---
id: fishnet
title: "FishNet"
summary: "Unity 状态复制、观察者与 tick 预测可以分别接入同一副本。"
group: 联网与回滚
order: 4
checked: '2026-12-09'
---

# FishNet

Unity 状态复制、观察者与 tick 预测可以分别接入同一副本。

## 适用场景

希望用相同的输入结构推进本地角色和权威模拟，并把已开宝箱作为持续状态发送给观察者。

## 接入与责任边界

通过 NetworkObject 表示实体，服务器接收请求并写入 SyncTypes。预测角色沿 Replicate 路径执行输入，用 Reconcile 数据校正；观察者规则决定谁能看见对象。

普通角色预测与碰撞体历史回溯是两种能力。官方把 ColliderRollback 标为 Pro；比较时单列该组件，核对实际发行版。拾取裁定和奖励去重属于业务。

## 原型验收

在公共版原型中验证两人移动、重复拾取、第三人加入。在需要射线历史补偿时单独评估 Pro 组件，记录是否真正用到该能力。

## 哪些玩法与技术用到

<!-- map:start -->

- [小队合作 PvE](../genres/coop.md)　用同步类型恢复迟加入者的副本状态。
- [竞技射击](../genres/shooter.md)　对照移动预测与碰撞体回溯的不同职责。
- [服务器权威](../techniques/authority.md)　用同步类型表达房间确认的状态。
- [移动预测与校正](../techniques/prediction.md)　对照 Replicate 与 Reconcile 输入和权威数据。
- [兴趣管理与视野过滤](../techniques/interest.md)　按观察者控制哪些网络对象进入同步。
- [状态同步与快照复制](../techniques/state-sync.md)　用同步类型复制归属，再独立验证移动预测。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [feab0ac48b](https://github.com/FirstGearGames/FishNet/tree/feab0ac48b503dda6db6b9bdebf5161f46850825) 为准，许可见[FishNet 自定义许可证（含 Pro 条款）](https://github.com/FirstGearGames/FishNet/blob/feab0ac48b503dda6db6b9bdebf5161f46850825/LICENSE.md)。

[预测控制方法](https://fish-networking.gitbook.io/docs/guides/features/prediction/creating-code/controlling-an-object) · [ColliderRollback 版别](https://fish-networking.gitbook.io/docs/fishnet-building-blocks/components/colliderrollback) · [三框架对照](../guides/unity-networking.md)
