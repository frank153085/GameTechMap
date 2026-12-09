---
id: box2d
title: "Box2D"
summary: "为二维刚体、碰撞和空间查询提供原生模拟能力。"
group: 导航与物理
order: 14
checked: '2026-12-09'
---

# Box2D

为二维刚体、碰撞和空间查询提供原生模拟能力。

## 适用场景

二维平台角色要区分接触、穿越与传感器事件，或需要独立于表现层复现物理问题。

## 接入与责任边界

可以先用 Unity Physics 2D 验证自身需求，直接使用上游 Box2D 需要核对引擎所用版本、托管绑定与平台构建。Unreal 中独立使用需接原生模块，并清晰映射二维坐标、单位和渲染对象。

不要让两个物理世界同时写同一角色。地面宽限、输入缓冲、命中去重和可回滚的游戏状态均由项目负责。

## 原型验收

在斜坡接缝处跳跃，再让高速物体越过薄墙，比较不同渲染帧率下的接触和终态。用于确定性玩法时另做目标平台的逐帧回放。

## 哪些玩法与技术用到

<!-- map:start -->

- [平台跳跃](../genres/platformer.md)　对照二维接触和形状扫掠，验证角色过接缝。
- [碰撞与物理](../techniques/physics.md)　验证二维接触、刚体与形状查询。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [1b7aa84014](https://github.com/erincatto/box2d/tree/1b7aa84014e40caeb90cd80523d08f1473a2ebbc) 为准，许可见[MIT](https://github.com/erincatto/box2d/blob/1b7aa84014e40caeb90cd80523d08f1473a2ebbc/LICENSE)。

[Box2D 官方文档](https://box2d.org/documentation/)
