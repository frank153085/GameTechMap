---
id: generation
title: "程序化生成"
group: 规则与内容
summary: "用版本化种子生成基础世界，再叠加玩家改动。"
order: 4
checked: '2026-12-09'
---

# 程序化生成

用版本化种子生成基础世界，再叠加玩家改动。

## 何时采用

适用于可复现地牢、地形、掉落和每日挑战；可玩性约束需要独立验证。

## 机制与实现

把拓扑、装饰和奖励放在不同随机流。先构造可达图再放奖励，存档记录生成器版本、随机状态与持久改动。

- **Unity**　独立 C# 生成器返回房间图，实例化层根据 ID 装载 Tilemap 或预制体。
- **Unreal**　PCG Framework 可按图布置环境，主路径、门钥匙约束与任务可达性由玩法层校验。
- **框架边界**　PCG 随机数算法提供可重现的序列，Unreal PCG 提供内容布置流程。二者都需要项目定义什么布局可玩。

## 验证

相同种子只增加装饰随机调用，关键路径和奖励应保持一致；新版本读旧档时按声明的版本策略还原。

## 哪些玩法用到

<!-- map:start -->

- [三消／益智](../genres/match-three.md) · 按需　需要每日相同题面时固定种子并验证有解。
- [Roguelike](../genres/roguelike.md) · 核心　生成可达的房间图、奖励和敌人，并分离随机流。
- [生存沙盒](../genres/survival.md) · 按需　程序化地形需绑定种子与生成器版本。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Procedural Content Generation](https://dev.epicgames.com/documentation/en-us/unreal-engine/procedural-content-generation-framework-in-unreal-engine)
- [PCG · 随机数生成器](https://www.pcg-random.org/)
- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
