---
id: platformer
title: "平台跳跃"
summary: "把输入缓冲、落地判定和平台运动做成可重复的动作手感。"
order: 2
checked: '2026-12-09'
starter:
  group: 移动与交手
  intent: 跳过沟壑，稳稳落在移动平台上
  focus: [feedback, simulation]
  now: 让角色可起跳、落地和重来，用同一道沟反复比较早按与晚按。
  upgrade: 允许落地前按跳时要缓存输入。加入移动平台后，再处理角色与平台在同一步的位移。
  later: 首个跳跃关可以推迟技能树、联机和全身程序化动画。
tech:
  - id: motion
    level: core
    reason: "状态机规定地面、上升、下落间的合法转换。"
  - id: physics
    level: core
    reason: "用扫掠与接触法线区分脚下平台、墙壁和天花板。"
  - id: time
    level: core
    reason: "固定模拟步保持起跳轨迹稳定。"
  - id: animation
    level: conditional
    reason: "有起跳、转向和落地混合时让动画读取动作状态。"
  - id: save
    level: conditional
    reason: "设置中途复活点时保存检查点和已取物品。"
dimensions:
  feedback:
    text: "跳跃按下后在最近的合法逻辑步起跳。落地缓冲由控制器消费，镜头平滑单独处理。"
    topic: motion
  simulation:
    text: "角色、脚下的移动平台和碰撞体在同一步交换位移；背景视差只随显示帧更新。"
    topic: physics
  authority:
    text: "单机控制器裁定落地、受击和收集，动画读取已确认状态。"
    topic: motion
  persistence:
    text: "退出到检查点时保留已取物品与复活点；临时速度和跳跃缓冲在复活时重置。"
    topic: save
frameworks:
  - id: box2d
    reason: "对照二维接触和形状扫掠，验证角色过接缝。"
---

# 平台跳跃

<!-- starter:start -->

## 我想跳过沟壑，稳稳落在移动平台上

先想清楚[操作反馈](#decision-feedback)和[同时模拟的对象](#decision-simulation)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**先选一条跳不过去的沟。** 玩家可能在离开台阶刚刚一瞬才按跳，也可能在落地前就按下。两种情况看起来都像“按了没反应”，原因却不同。分别决定离开边缘后多久还能起跳，以及落地前多久的输入可以保留。

**平台动起来后，再看碰撞。** 角色站在平台上过接缝时，如果脚下反复切换为悬空，就会丢掉跳跃。二维可从 Unity 2D 的碰撞查询入手。需要理解接触形状时可对照 [Box2D](../frameworks/box2d.md)。宽限时间、起跳高度和镜头跟随仍由玩法定。

## 玩法约束与架构选择

示例是单机侧视闯关。跳跃高度、离开边缘后的宽限时间和落地前的预输入决定操作手感。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 跳跃按下后在最近的合法逻辑步起跳。落地缓冲由控制器消费，镜头平滑单独处理。 [角色运动与动作状态机](../techniques/motion.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 角色、脚下的移动平台和碰撞体在同一步交换位移；背景视差只随显示帧更新。 [碰撞与物理](../techniques/physics.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 单机控制器裁定落地、受击和收集，动画读取已确认状态。 [角色运动与动作状态机](../techniques/motion.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 退出到检查点时保留已取物品与复活点；临时速度和跳跃缓冲在复活时重置。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["按下跳跃"] --> R["缓冲输入与动作切换"] --> M["扫掠位移及落地判定"]
  M --> V["姿势与相机跟随"]
  M --> S["检查点与收集物"]
```

采样按键并记录时间，模拟步消费缓冲，在同一坐标系里合成角色与平台位移。落地后才更新站立状态，镜头在显示帧插值；经过检查点时保存稳定位置。

## 技术组合

<!-- map:start -->

- <a id="tech-motion"></a>**核心** · [角色运动与动作状态机](../techniques/motion.md)　状态机规定地面、上升、下落间的合法转换。
- <a id="tech-physics"></a>**核心** · [碰撞与物理](../techniques/physics.md)　用扫掠与接触法线区分脚下平台、墙壁和天花板。
- <a id="tech-time"></a>**核心** · [模拟时钟与离线推进](../techniques/time.md)　固定模拟步保持起跳轨迹稳定。
- <a id="tech-animation"></a>**按需** · [动画与战斗表现](../techniques/animation.md)　有起跳、转向和落地混合时让动画读取动作状态。
- <a id="tech-save"></a>**按需** · [存档与恢复](../techniques/save.md)　设置中途复活点时保存检查点和已取物品。

### 可选框架

- [Box2D](../frameworks/box2d.md)　对照二维接触和形状扫掠，验证角色过接缝。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维移动与触控首选 Unity 的 2D 查询和自定义控制器。将跳跃参数集中到可编辑配置。
- **Unreal**　三维角色和复杂动作衔接占主导时，可用 Unreal Character Movement 与动画蓝图，并扩展自定义移动模式。
- **框架边界**　Box2D 可参考形状查询与接触机制。跳跃宽限、单向平台穿越和相机跟随是玩法代码。

### Unity 和 Unreal 同题验收

**题目。** 单机侧视角色落到横移平台前按一次跳。在两条路线中固定平台速度、角色尺寸与输入缓冲窗口，分别在窗口内和窗口外按键。窗口内只起跳一次，窗口外按约定失效。观察起跳时的水平位移，确认平台速度只继承一次。

- **Unity 路线。** Rigidbody2D 和碰撞查询提供接触与运动数据。项目记录按键时间，在落地时消费有效输入，约定何时继承平台速度。已有二维碰撞关卡时，这条路线可直接沿用关卡几何。[Rigidbody2D](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D.html)
- **Unreal 路线。** 同一侧视关卡可限制角色在一个平面运动，用 Character Movement 的落地与移动基座状态判断时机。项目决定输入窗口，并核对组件已继承的基座运动，避免再手动叠加一次。需要沿用三维可移动平台和角色碰撞时，可以保留这套资产继续测试。[Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent)

用同一串按键在不同渲染帧率下重试，分别记下输入、落地、起跳三次事件与当时的速度。这样可以判断差异来自输入采样、规则更新还是显示插值。

## 难点验证

1. 在移动平台边缘起跳，对照角色世界速度和平台速度，验证未重复继承水平位移。
2. 同一段输入分别在高、低渲染帧率播放，记录起跳逻辑步、最高点与落点；结果应在设定容差内。

## 原型验收

**最小切片。** 一段斜坡、一个往返平台、一个低顶和一个检查点。

**通过条件。** 落地前输入可触发下一跳，撞顶后转为下落，复活时不会卡入移动平台。

**可以延后。** 多人协作、复杂攀爬和动画换装。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 让角色可起跳、落地和重来，用同一道沟反复比较早按与晚按。
- **什么条件下再升级？** 允许落地前按跳时要缓存输入。加入移动平台后，再处理角色与平台在同一步的位移。
- **可以暂缓什么？** 首个跳跃关可以推迟技能树、联机和全身程序化动画。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
- [Unreal · Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-networked-movement-in-the-character-movement-component-for-unreal-engine)
- [Box2D 官方文档](https://box2d.org/documentation/)
- [Gaffer on Games · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
