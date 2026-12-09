---
id: luban
title: "Luban"
summary: "从结构定义和源表生成游戏配置及配套读取代码。"
group: 配置与交付
order: 1
checked: '2026-12-09'
---

# Luban

从结构定义和源表生成游戏配置及配套读取代码。

## 适用场景

武器表引用效果、图标和模型，客户端与服务端都要读同一规则时，Luban 可以接管生成步骤。

## 接入与责任边界

在构建阶段维护类型、字段和引用关系，为目标语言及数据格式生成产物。Unity C# 读取器随客户端编译；Unreal 项目评估 C++ 导出及自定义类型映射，并通过小表验证目标工具链。

表间引用验证与资源文件存在性是两项检查。项目负责资源键校验、稳定 ID、配置与客户端的版本配对以及分发。

## 原型验收

给武器表加一个引用不存在的效果，再引入旧端无法理解的必填语义。第一种应在发布前报错，第二种由兼容检查挡住。用旧端、当前端分别验证候选批次。

## 哪些玩法与技术用到

<!-- map:start -->

- [三消／益智](../genres/match-three.md)　导出障碍与目标表，校验关卡引用。
- [Roguelike](../genres/roguelike.md)　验证随机房间池和道具之间的配置引用。
- [动作 RPG](../genres/action-rpg.md)　导出武器定义并与效果 ID 对齐。
- [塔防](../genres/tower-defense.md)　整理塔、波次和敌人之间的依赖。
- [放置养成](../genres/idle.md)　配套发布产出曲线和奖品定义。
- [内容配置](../techniques/content.md)　用生成器验证表间关系，区分配置结构与运行时实例。
- [资源与配置更新](../techniques/asset-updates.md)　生成武器数据和配套读取代码，验证表间引用及客户端兼容性。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [87f3b2fa94](https://github.com/focus-creative-games/luban/tree/87f3b2fa9445c8fffeec198521cc9ecb18616641) 为准，许可见[MIT](https://github.com/focus-creative-games/luban/blob/87f3b2fa9445c8fffeec198521cc9ecb18616641/LICENSE)。
