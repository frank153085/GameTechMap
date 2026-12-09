---
id: animation
title: "动画与战斗表现"
group: 角色与模拟
summary: "让姿势、声音和粒子与玩法时序对齐。"
order: 7
checked: '2026-12-09'
---

# 动画与战斗表现

让姿势、声音和粒子与玩法时序对齐。

## 何时采用

动作有前摇、有效段与后摇，或预测重演可能重复触发表现时采用。

## 机制与实现

模拟产生动作相位与命中编号，表现层映射到片段和混合参数。取消动作时关闭窗口，重演同一事件时用编号去重。

- **Unity**　Animator Controller 与 Blend Tree 组织姿势，动画事件可驱动脚步；权威伤害在模拟层结算。
- **Unreal**　动画蓝图管理姿势，Montage 编排阶段，Notify 对齐音效或武器轨迹。
- **框架边界**　引擎提供采样和混合。逐帧招式数据、打断规则和重演去重由项目定义。

## 验证

有效段中途转场并触发一次纠偏，确认窗口已关闭，同次命中只播一次声音，低显示帧率不会漏算命中。

## 哪些玩法用到

<!-- map:start -->

- [平台跳跃](../genres/platformer.md) · 按需　有起跳、转向和落地混合时让动画读取动作状态。
- [动作 RPG](../genres/action-rpg.md) · 核心　动画时间与有效判定窗口对齐。
- [格斗](../genres/fighting.md) · 核心　表现层读取战斗状态及命中编号。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Animator Controller](https://docs.unity3d.com/Manual/class-AnimatorController.html)
- [Unreal · Animation Montages](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-montage-in-unreal-engine)
- [GGPO 开发指南](https://github.com/pond3r/ggpo/blob/master/doc/DeveloperGuide.md)
