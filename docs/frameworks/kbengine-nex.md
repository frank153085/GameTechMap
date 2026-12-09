---
id: kbengine-nex
title: "KBEngine-Nex"
summary: "以独立服务端运行共享世界的实体和空间，让 Unity 或 Unreal 客户端接收各自可见的变化。"
group: 服务端与托管
order: 15
checked: '2026-12-09'
---

# KBEngine-Nex

两名玩家在同一座城里见面、交易，随后一人进入副本。附近玩家只需看见角色走远，买家却需要在重连后找回刚买的装备。这两类状态的接收者、更新频率和保存时点都不同。

## 什么时候值得选

如果世界在玩家离线后仍要运行，地图要持续模拟角色和怪物，并按距离把变化发给不同玩家，可以评估 KBEngine-Nex。它是独立的游戏服务端引擎，底层使用 C++，玩法逻辑使用 Python。Unity 可以走上游的 C# SDK 路线，Unreal 可以从 UE5 示例看客户端如何接收实体事件并更新画面。[固定版本说明](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/README.md) · [Unity 示例](https://github.com/KBEngineLab/demo_kbengine_unity3d_default/tree/3b3bc6c7c409391314043b36e70966a42e280dc6) · [UE5 示例](https://github.com/KBEngineLab/demo_kbengine_ue5_default/tree/60aeda993873e3da64c0c70048457912da853613)

如果当前只想验证一次双人交易，可以先做两个账号、一件装备和一份交易记录。等到角色需要持续存在、跨空间活动或观察一群附近玩家时，再把这些需求纳入服务端选型。[MMORPG 第一版怎么取舍](../genres/mmorpg.md#第一版怎么取舍)

## 从城镇到副本，谁负责什么

- **角色进入地图。** BaseApp 上的实体可以创建角色在目标空间的 Cell 实体。CellApp 承载空间内的位置与交互。项目需要决定什么时候接受移动或传送请求，以及切图期间的迟到指令如何处理。[Base 实体接口](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/kbe/src/server/baseapp/entity.h) · [Cell 实体接口](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/kbe/src/server/cellapp/entity.h)
- **其他玩家看见角色。** CellApp 的 Witness 维护观察范围，并处理实体进入、离开视野。经过买家身旁的人可以看到外观变化，装备价格和背包明细则要按业务权限发送。[Witness 接口](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/kbe/src/server/cellapp/witness.h) · [兴趣管理与视野过滤](../techniques/interest.md)
- **买家带着装备下线。** 引擎提供实体写库与完成回调，DBMgr 处理实体读写。一次交易涉及买家余额、卖家余额和物品归属，项目仍要把它们作为一笔业务处理，为重试保存可查询的成交结果。[Base 写库接口](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/kbe/src/server/baseapp/entity.h) · [DBMgr 接口](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/kbe/src/server/dbmgr/dbmgr.h) · [事务与幂等结算](../techniques/transactions.md)

若项目还有独立副本，城镇模拟和副本进程分配可分别评估。[比较常驻世界、匹配与进程分配](../guides/framework-choices.md#不同工作如何配合)

## 原型验收

1. **观察范围。** 让第三名玩家走近交易双方、走远，再返回。记录他接收的实体和字段。回来能看见买家当前穿戴的装备，离开后停止收到对方的位置更新，全程只向交易双方发私有交易详情。
2. **断线重试。** 一笔交易已提交、买家尚未收到回执时断开连接。重连后用原交易编号查询或重试。通过条件是装备只有一个主人，金额只转移一次，重复请求返回同一成交结果。
3. **跨空间接管。** 买家进副本时，再发一条属于旧城镇的拾取请求。核对由哪个空间处理角色、客户端最终展示哪张地图，以及背包有几份记录。角色应只在当前空间完成新的交互。

## 哪些玩法与技术用到

<!-- map:start -->

- [MMORPG](../genres/mmorpg.md)　把共享城镇的空间模拟与角色持久化分开，检查进副本后的实体归属。
- [服务器权威](../techniques/authority.md)　划分 Base 实体与 Cell 实体的职责，验证传送后由哪个空间处理交互。
- [兴趣管理与视野过滤](../techniques/interest.md)　用 Witness 跟踪进出视野的实体，再按权限区分可公开外观与私有背包。
- [事务与幂等结算](../techniques/transactions.md)　用交易断线重试区分实体写库与跨角色结算，项目负责唯一流水和成交回执。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09，以上接口以 v3.0.8.1（`e64d1a277d`）为准。该标签的根目录提供 GPLv3、LGPLv3 两份文本，Base 实体头文件注明 LGPLv3 或更新版本。核对分发条件时应对应到所采用的组件及其文件声明。[官方发行页](https://github.com/KBEngineLab/KBEngine-Nex/releases/tag/v3.0.8.1) · [固定提交](https://github.com/KBEngineLab/KBEngine-Nex/tree/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7) · [GPL 原文](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/GPL-LICENSE.txt) · [LGPL 原文](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/LGPL-LICENSE.txt) · [Base 实体文件声明](https://github.com/KBEngineLab/KBEngine-Nex/blob/e64d1a277d04d5fc61e4e700abf4356abb1f4bf7/kbe/src/server/baseapp/entity.h)
