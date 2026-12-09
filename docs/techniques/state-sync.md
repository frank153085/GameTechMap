---
id: state-sync
title: 状态同步与快照复制
summary: 权威端结算后复制可见状态，以基线、增量和确认序号处理迟加入与校正。
group: 联网与对局
order: 21
checked: '2026-12-09'
frameworks:
  - id: purrnet
    reason: 用共享状态和观察者机制实现宝箱迟加入。
  - id: fishnet
    reason: 用同步类型复制归属，再独立验证移动预测。
  - id: mirror
    reason: 用 SyncVar 恢复当前状态，远端连续运动可用快照插值。
---

# 状态同步与快照复制

玩家点了拾取，房间验证距离与归属，然后复制“物品归玩家 A”。后来进入房间的玩家只需要知道当前归属。拾取声和提示可以作为即时反馈单独传递。比较同一动作使用输入同步时会怎样：[帧同步和状态同步怎么选](../guides/sync-models.md)。

## 从状态写入到屏幕

1. 客户端发送意图与序号，服务端在接受步校验并写入对象。为观察者建立基线，记录对象身份、相关字段和有效时刻。
2. 后续更新可以发送独立快照，或相对于已知基线的增量。若依赖的基线丢失，请求或等待完整基线；按序号忽略旧结果。不可丢的资产转移另走可去重的业务结算。
3. 远端角色的连续位置可在历史快照之间插值。开关、阵营、装备归属等离散字段在生效时切换。本地预测角色从最新确认状态重演尚未处理的输入。
4. 迟加入或重新获得视野时先装载当前基线，再消费更晚的更新。对象销毁、离开视野与重新生成使用明确标识，避免晚包复活旧对象。

这里用“状态同步”涵盖权威状态复制。只在客户端插值快照、在客户端也模拟并接受纠正，是两种不同实现。服务器权威描述写入权；复制描述状态怎样送达。[权威](authority.md) · [兴趣管理](interest.md) · [移动预测](prediction.md)

## Unity 和 Unreal 的落地

Unity 可以从 GameObject 的对象复制开始，对少量需要及时响应的角色接预测模拟。Unreal 用服务器 RPC 提交意图、属性复制持有结果，再用角色移动组件校正位移。两边都应先列出状态的写入者、接收者、迟加入所需字段和瞬时事件。Unity 的三个候选用相同原型对比：[联机框架对照](../guides/unity-networking.md)。

## 验证

- 两人抢同一物品，然后让第三人进入。所有端应看到同一所有者，第三人无需重播拾取事件。
- 故意晚送旧的位置更新并丢弃一个增量基线。记录基线号、确认输入和最后成功应用的序号，客户端应恢复到有效快照，过期包不会把物品或角色移回旧状态。

## 哪些玩法用到

<!-- map:start -->

- [塔防](../genres/tower-defense.md) · 按需　双方接收已确认的塔位、金币和波次，使拒绝与成功在两端一致。
- [小队合作 PvE](../genres/coop.md) · 核心　房主发当前实体状态，迟加入先拿完整基线。
- [竞技射击](../genres/shooter.md) · 核心　权威位置与命中结果按快照或字段复制下发。
- [竞速](../genres/racing.md) · 核心　服务器回传赛段和车辆状态；本车校正与对手插值分别处理。
- [即时战略 RTS](../genres/rts.md) · 按需　当跨端确定性或隐藏信息成为约束时，可改评按视野复制的权威路线。
- [英雄对战 MOBA](../genres/moba.md) · 核心　服务器按队伍发送权威世界的可见部分。
- [生存沙盒](../genres/survival.md) · 按需　联机时先传区块基线，再传附近建筑与容器的状态差量。
- [MMORPG](../genres/mmorpg.md) · 核心　地图服向玩家复制关注范围内的状态与重连基线。

### 可选框架

- [PurrNet](../frameworks/purrnet.md)　用共享状态和观察者机制实现宝箱迟加入。
- [FishNet](../frameworks/fishnet.md)　用同步类型复制归属，再独立验证移动预测。
- [Mirror](../frameworks/mirror.md)　用 SyncVar 恢复当前状态，远端连续运动可用快照插值。

<!-- map:end -->

## 资料

[Snapshot Interpolation](https://gafferongames.com/post/snapshot_interpolation/) · [State Synchronization](https://gafferongames.com/post/state_synchronization/) · [Unreal 属性复制](https://dev.epicgames.com/documentation/en-us/unreal-engine/replicate-actor-properties-in-unreal-engine)
