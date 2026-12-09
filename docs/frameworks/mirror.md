---
id: mirror
title: "Mirror"
summary: "用 Command、SyncVar 和快照插值串起权威房间中的输入与状态。"
group: 联网与回滚
order: 5
checked: '2026-12-09'
---

# Mirror

用 Command、SyncVar 和快照插值串起权威房间中的输入与状态。

## 适用场景

合作房间需要清晰的请求／结果边界，队友运动还要在抖动下保持平滑。

## 接入与责任边界

Unity NetworkIdentity 标识网络对象，Command 提交意图，服务器更新 SyncVar；ClientRpc 可通知在场玩家播放瞬时反馈。远端的 NetworkTransform 可缓冲快照再插值。

上游将通用客户端预测文档标为实验性。快照插值能平滑看到的远端轨迹，本地角色即时响应与权威校正需要单独验收。

## 原型验收

两端同时请求拾取，再连接清空缓存的第三端。第三端读取已开启字段，不额外触发奖励。延迟移动快照时分别记录本地输入响应与远端轨迹。

## 哪些玩法与技术用到

<!-- map:start -->

- [小队合作 PvE](../genres/coop.md)　用 SyncVar 和命令完成共享宝箱。
- [竞速](../genres/racing.md)　对手车辆可用快照插值，本车预测需单独评估。
- [服务器权威](../techniques/authority.md)　通过 Command 提交意图，服务端更新 SyncVar。
- [移动预测与校正](../techniques/prediction.md)　将实验性预测与常规远端插值分别验证。
- [兴趣管理与视野过滤](../techniques/interest.md)　核验对象可见性与私有字段的发送范围。
- [状态同步与快照复制](../techniques/state-sync.md)　用 SyncVar 恢复当前状态，远端连续运动可用快照插值。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [ff17fbdad1](https://github.com/MirrorNetworking/Mirror/tree/ff17fbdad17dd9229a9fb1e1ffd7ee58ce33e1f8) 为准，许可见[MIT](https://github.com/MirrorNetworking/Mirror/blob/ff17fbdad17dd9229a9fb1e1ffd7ee58ce33e1f8/LICENSE)。

[快照插值](https://mirror-networking.gitbook.io/docs/manual/components/network-transform/snapshot-interpolation) · [预测状态说明](https://mirror-networking.gitbook.io/docs/manual/general/client-side-prediction) · [三框架对照](../guides/unity-networking.md)
