---
id: physics
title: "碰撞与物理"
group: 角色与模拟
summary: "为移动、接触与命中选择空间查询和模拟步。"
order: 6
checked: '2026-12-09'
frameworks:
  - id: box2d
    reason: "验证二维接触、刚体与形状查询。"
---

# 碰撞与物理

为移动、接触与命中选择空间查询和模拟步。

## 何时采用

落地检测、武器扫掠、车轮受力和格斗判定对碰撞响应有不同要求。

## 机制与实现

明确位置的写入方。穿越检测使用形状扫掠，需要碰撞响应的对象交给刚体求解。高速物体检查前后位置之间的运动，按攻击和目标 ID 合并重复接触。

- **Unity**　分别选用 2D 或 3D 查询与刚体，分开观察固定步模拟和渲染插值。
- **Unreal**　Chaos 提供刚体与形状查询，可组合角色胶囊扫掠、命中框或车辆模型。
- **框架边界**　Box2D 提供二维物理与接触机制。业务命中、接触伤害和跨平台确定性需要项目验证。

## 验证

高速物体穿过薄墙、角色站在接缝时，对照多个渲染帧率下的接触时间、漏判与重复命中。

## 哪些玩法用到

<!-- map:start -->

- [平台跳跃](../genres/platformer.md) · 核心　用扫掠与接触法线区分脚下平台、墙壁和天花板。
- [动作 RPG](../genres/action-rpg.md) · 核心　武器扫掠与受击体提供候选命中。
- [竞技射击](../genres/shooter.md) · 核心　射线与历史碰撞体用于即时命中查询。
- [竞速](../genres/racing.md) · 核心　轮胎接触、悬挂与车身姿态决定手感。
- [格斗](../genres/fighting.md) · 核心　逻辑帧中的判定框与受击框决定命中。

### 可选框架

- [Box2D](../frameworks/box2d.md)　验证二维接触、刚体与形状查询。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Box2D 官方文档](https://box2d.org/documentation/)
- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
- [Unreal · Chaos Vehicles](https://dev.epicgames.com/documentation/en-us/unreal-engine/vehicles-in-unreal-engine)
