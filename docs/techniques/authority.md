---
id: authority
title: "服务器权威"
group: 联网与对局
summary: "让客户端发送意图，由拥有状态的进程裁定结果。"
order: 13
checked: '2026-12-09'
frameworks:
  - id: kbengine-nex
    reason: "划分 Base 实体与 Cell 实体的职责，验证传送后由哪个空间处理交互。"
  - id: purrnet
    reason: "用服务端写入的共享状态校验迟加入。"
  - id: fishnet
    reason: "用同步类型表达房间确认的状态。"
  - id: mirror
    reason: "通过 Command 提交意图，服务端更新 SyncVar。"
  - id: et
    reason: "用实体消息路由限制地图写入权。"
---

# 服务器权威

让客户端发送意图，由拥有状态的进程裁定结果。

[从写入者到接收者：状态同步](state-sync.md)

## 何时采用

多个玩家能争用物品、互相造成伤害或看到不同信息时需要明确最终裁定方。房主进程也可承担该职责。

## 机制与实现

识别发件人、校验对象归属与阶段、应用规则，再下发状态和事件。持久状态支持迟加入，瞬时事件驱动当下反馈，二者有不同的补发策略。

- **Unity**　Netcode for GameObjects 提供 RPC 和状态复制；复杂物理或输入预测需结合实际网络模型实现。
- **Unreal**　服务器 RPC 提交意图，属性复制下发结果，可运行在监听服务器或独立服务器。
- **框架边界**　Nakama 权威房间可承载独立规则循环。消息通道不替项目检查冷却、距离、费用或重复请求。

## 验证

两端同时领取同一物品，再让第三端加入。存在唯一领取者，晚加入者能获得最终结果，一次性表现不会重新结算。

## 哪些玩法用到

<!-- map:start -->

- [动作 RPG](../genres/action-rpg.md) · 按需　加入协作战斗时由服务器裁定命中与消耗。
- [塔防](../genres/tower-defense.md) · 按需　房主裁定争抢同一格的顺序，占地和扣费一起生效。
- [回合制卡牌](../genres/turn-card.md) · 核心　房间校验出牌和扣费。
- [小队合作 PvE](../genres/coop.md) · 核心　房主负责 AI、战利品与交互裁定。
- [竞技射击](../genres/shooter.md) · 核心　服务器裁定移动合法性、弹药与命中。
- [竞速](../genres/racing.md) · 核心　服务器确认检查点顺序与成绩。
- [英雄对战 MOBA](../genres/moba.md) · 核心　服务器统一裁定技能消耗、伤害与死亡。
- [生存沙盒](../genres/survival.md) · 按需　开启联机时由服务器裁定采集与放置。
- [MMORPG](../genres/mmorpg.md) · 核心　地图进程拥有角色当前位置与即时战斗。

### 可选框架

- [KBEngine-Nex](../frameworks/kbengine-nex.md)　划分 Base 实体与 Cell 实体的职责，验证传送后由哪个空间处理交互。
- [PurrNet](../frameworks/purrnet.md)　用服务端写入的共享状态校验迟加入。
- [FishNet](../frameworks/fishnet.md)　用同步类型表达房间确认的状态。
- [Mirror](../frameworks/mirror.md)　通过 Command 提交意图，服务端更新 SyncVar。
- [ET](../frameworks/et.md)　用实体消息路由限制地图写入权。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Netcode for GameObjects 上游仓库](https://github.com/Unity-Technologies/com.unity.netcode.gameobjects)
- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
