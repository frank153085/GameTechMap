---
id: recast
title: "Recast / Detour"
summary: "生成导航网格，并在网格上查询可达多边形和路径。"
group: 导航与物理
order: 13
checked: '2026-12-09'
---

# Recast / Detour

生成导航网格，并在网格上查询可达多边形和路径。

## 适用场景

三维不规则地形需要寻路时评估导航网格；棋盘塔防可先在玩法网格上验证封路。

## 接入与责任边界

Recast 构建导航表面，Detour 查询网格；可按需评估瓦片缓存和人群模块。Unity 可先测 AI Navigation，Unreal 可先测 Navigation System。绕开引擎接口直接接入原生库时，需要构建、绑定与坐标转换。

目标选择、阵营视野、拥堵策略与跨平台锁步一致性由玩法定义。离线烘焙和运行时查询的坐标、代理半径及高度应保持一致。

## 原型验收

用不同半径的单位通过窄桥，临时封路再打开替代路线。记录可达性与重算范围；若用于锁步，同一命令需跨平台重放对账。

## 哪些玩法与技术用到

<!-- map:start -->

- [塔防](../genres/tower-defense.md)　三维不规则路线可评估导航网格；格子封路仍由玩法校验。
- [即时战略 RTS](../genres/rts.md)　评估群体路径查询并验证锁步所需的跨平台一致性。
- [AI 与寻路](../techniques/navigation.md)　对照导航网格构建和运行时查询的职责。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [9f4ce64458](https://github.com/recastnavigation/recastnavigation/tree/9f4ce64458dfae86e1239c525ddc219c4e9e06f1) 为准，许可见[Zlib](https://github.com/recastnavigation/recastnavigation/blob/9f4ce64458dfae86e1239c525ddc219c4e9e06f1/License.txt)。
