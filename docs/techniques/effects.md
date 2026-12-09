---
id: effects
title: "技能与状态效果"
group: 规则与内容
summary: "明确每次效果的来源、层数、时钟与移除条件。"
order: 2
checked: '2026-12-09'
---

# 技能与状态效果

明确每次效果的来源、层数、时钟与移除条件。

## 何时采用

减速、护盾、沉默或持续伤害有多个来源，或者道具可以修改触发规则时采用。

## 机制与实现

冰塔按秒减速，卡牌在回合边界倒计时，动作 RPG 则可能随招式取消而终止。共享定义保存修正量，运行时实例记录目标和到期点，结算层按规定顺序聚合。

- **Unity**　ScriptableObject 保存定义，用 C# 对象保存效果层数、实例来源和时钟。
- **Unreal**　GAS 的 Ability 表达施法，Attribute 记录属性，Gameplay Effect 表达持续或即时修改。
- **框架边界**　GAS 提供效果机制。不同来源能否叠层、先加后乘、驱散与死亡如何处理由项目定义。

## 验证

叠加两个不同来源的减速，先令一个到期，再驱散另一个。每次属性变化都应能定位到来源，最终速度回到基准。

## 哪些玩法用到

<!-- map:start -->

- [Roguelike](../genres/roguelike.md) · 核心　道具在本局组合、叠层或改变攻击的触发条件。
- [动作 RPG](../genres/action-rpg.md) · 核心　处理消耗、持续伤害和叠层规则。
- [塔防](../genres/tower-defense.md) · 核心　冰塔的减速有时长、来源与叠加上限。
- [回合制卡牌](../genres/turn-card.md) · 核心　卡牌的持续效果按回合边界推进。
- [小队合作 PvE](../genres/coop.md) · 按需　有多来源增益时按实例维护层数。
- [英雄对战 MOBA](../genres/moba.md) · 核心　英雄技能共享冷却、标签、叠层和持续效果。
- [MMORPG](../genres/mmorpg.md) · 核心　角色职业和装备提供持续能力。
- [放置养成](../genres/idle.md) · 按需　有限时加速道具时把有效期切成独立计算区间。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
