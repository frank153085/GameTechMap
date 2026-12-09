---
id: action-rpg
title: "动作 RPG"
summary: "将招式窗口、资源消耗与命中表现对齐。"
order: 4
checked: '2026-12-09'
tech:
  - id: motion
    level: core
    reason: "定义前摇、有效、后摇与闪避取消窗口。"
  - id: effects
    level: core
    reason: "处理消耗、持续伤害和叠层规则。"
  - id: animation
    level: core
    reason: "动画时间与有效判定窗口对齐。"
  - id: physics
    level: core
    reason: "武器扫掠与受击体提供候选命中。"
  - id: authority
    level: conditional
    reason: "加入协作战斗时由服务器裁定命中与消耗。"
  - id: asset-updates
    level: conditional
    reason: "允许客户端独立下载新武器和图标时配套发布资源与配置。"
dimensions:
  feedback:
    text: "按键先给起手姿势；有效窗口内才可扣血，取消动作要立即关掉尚未结算的窗口。"
    topic: animation
  simulation:
    text: "同一击涉及攻击者、目标、武器扫掠和生效的修正。远景角色可按重要性降频。"
    topic: physics
  authority:
    text: "本地战斗模型持有消耗、命中与硬直。联机版将这些写入权移到战斗服务器。"
    topic: authority
  persistence:
    text: "装备和任务跨场景保留；读档恢复生命和检查点，进行到一半的招式按存档边界重置。"
    topic: save
frameworks:
  - id: luban
    reason: "导出武器定义并与效果 ID 对齐。"
  - id: yooasset
    reason: "上线新武器时按清单交付图标、模型及依赖。"
---

# 动作 RPG

示例是第三人称单机近战。一次攻击可以被闪避取消，武器能给目标施加持续效果。

## 玩法约束与架构选择

<!-- dimensions:start -->

- **玩家的操作要多快得到反馈？** 按键先给起手姿势；有效窗口内才可扣血，取消动作要立即关掉尚未结算的窗口。 [动画与战斗表现](../techniques/animation.md)
- **哪些对象必须一起模拟？** 同一击涉及攻击者、目标、武器扫掠和生效的修正。远景角色可按重要性降频。 [碰撞与物理](../techniques/physics.md)
- **谁有权决定结果？** 本地战斗模型持有消耗、命中与硬直。联机版将这些写入权移到战斗服务器。 [服务器权威](../techniques/authority.md)
- **退出后哪些状态必须保留？** 装备和任务跨场景保留；读档恢复生命和检查点，进行到一半的招式按存档边界重置。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["攻击或闪避输入"] --> R["能力激活与取消规则"] --> M["命中窗口及效果实例"]
  M --> V["动画混合与受击反馈"]
  M --> S["装备和角色进度"]
```

攻击启动时消耗体力并取得一次攻击编号。有效窗口内查询目标并按编号去重；取消时注销残留窗口。已命中目标上的持续效果按自己的生命周期结算。

## 技术组合

<!-- map:start -->

- **核心** · [角色运动与动作状态机](../techniques/motion.md)　定义前摇、有效、后摇与闪避取消窗口。
- **核心** · [技能与状态效果](../techniques/effects.md)　处理消耗、持续伤害和叠层规则。
- **核心** · [动画与战斗表现](../techniques/animation.md)　动画时间与有效判定窗口对齐。
- **核心** · [碰撞与物理](../techniques/physics.md)　武器扫掠与受击体提供候选命中。
- **按需** · [服务器权威](../techniques/authority.md)　加入协作战斗时由服务器裁定命中与消耗。
- **按需** · [资源与配置更新](../techniques/asset-updates.md)　允许客户端独立下载新武器和图标时配套发布资源与配置。

### 可选框架

- [Luban](../frameworks/luban.md)　导出武器定义并与效果 ID 对齐。
- [YooAsset](../frameworks/yooasset.md)　上线新武器时按清单交付图标、模型及依赖。

<!-- map:end -->

## 引擎与框架

- **Unity**　需要自定义轻量战斗模型或以俯视画面为主时，Unity 可组合 Animator、物理查询和 C# 效果实例。
- **Unreal**　带三维动作衔接和复杂技能的示例首选 Unreal。GAS 承载能力、属性和效果，Montage 编排动作段落。
- **框架边界**　GAS 提供能力生命周期。武器扫掠、同招去重和招式设计仍由项目实现；Unity 方案需自行实现效果叠层语义。

## 难点验证

1. 在有效帧前后各插入一次闪避，逐帧检查消耗、扫掠开关与最终状态，取消后不应出现幽灵命中。
2. 武器跨多个碰撞体连续接触同一目标。记录攻击编号和目标 ID，单段攻击只扣一次血。

## 原型验收

**最小切片。** 轻击、闪避、一把带持续效果的武器和一个可被击倒的敌人。

**通过条件。** 慢放能解释每次扣血来自哪次攻击；动画转场不额外扣体力，换装备后原效果按定义结束。

**可以延后。** 大型技能树、联网预测和完整装备经济。

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
- [Unreal · Animation Montages](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-montage-in-unreal-engine)
- [Unity · Animator Controller](https://docs.unity3d.com/Manual/class-AnimatorController.html)
- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
