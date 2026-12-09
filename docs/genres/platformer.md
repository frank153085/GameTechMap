---
id: platformer
title: "平台跳跃"
summary: "把输入缓冲、落地判定和平台运动做成可重复的动作手感。"
order: 2
checked: '2026-12-09'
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

示例是单机侧视闯关。跳跃高度、离开边缘后的宽限时间和落地前的预输入决定操作手感。

## 玩法约束与架构选择

<!-- dimensions:start -->

- **玩家的操作要多快得到反馈？** 跳跃按下后在最近的合法逻辑步起跳。落地缓冲由控制器消费，镜头平滑单独处理。 [角色运动与动作状态机](../techniques/motion.md)
- **哪些对象必须一起模拟？** 角色、脚下的移动平台和碰撞体在同一步交换位移；背景视差只随显示帧更新。 [碰撞与物理](../techniques/physics.md)
- **谁有权决定结果？** 单机控制器裁定落地、受击和收集，动画读取已确认状态。 [角色运动与动作状态机](../techniques/motion.md)
- **退出后哪些状态必须保留？** 退出到检查点时保留已取物品与复活点；临时速度和跳跃缓冲在复活时重置。 [存档与恢复](../techniques/save.md)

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

- **核心** · [角色运动与动作状态机](../techniques/motion.md)　状态机规定地面、上升、下落间的合法转换。
- **核心** · [碰撞与物理](../techniques/physics.md)　用扫掠与接触法线区分脚下平台、墙壁和天花板。
- **核心** · [模拟时钟与离线推进](../techniques/time.md)　固定模拟步保持起跳轨迹稳定。
- **按需** · [动画与战斗表现](../techniques/animation.md)　有起跳、转向和落地混合时让动画读取动作状态。
- **按需** · [存档与恢复](../techniques/save.md)　设置中途复活点时保存检查点和已取物品。

### 可选框架

- [Box2D](../frameworks/box2d.md)　对照二维接触和形状扫掠，验证角色过接缝。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维移动与触控首选 Unity 的 2D 查询和自定义控制器。将跳跃参数集中到可编辑配置。
- **Unreal**　三维角色和复杂动作衔接占主导时，可用 Unreal Character Movement 与动画蓝图，并扩展自定义移动模式。
- **框架边界**　Box2D 可参考形状查询与接触机制。跳跃宽限、单向平台穿越和相机跟随是玩法代码。

## 难点验证

1. 在移动平台边缘起跳，对照角色世界速度和平台速度，验证未重复继承水平位移。
2. 同一段输入分别在高、低渲染帧率播放，记录起跳逻辑步、最高点与落点；结果应在设定容差内。

## 原型验收

**最小切片。** 一段斜坡、一个往返平台、一个低顶和一个检查点。

**通过条件。** 落地前输入可触发下一跳，撞顶后转为下落，复活时不会卡入移动平台。

**可以延后。** 多人协作、复杂攀爬和动画换装。

## 资料

资料核对日期为 2026-12-09。

- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
- [Unreal · Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-networked-movement-in-the-character-movement-component-for-unreal-engine)
- [Box2D 官方文档](https://box2d.org/documentation/)
- [Gaffer on Games · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
