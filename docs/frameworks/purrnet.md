---
id: purrnet
title: "PurrNet"
summary: "以网络对象、同步变量和 RPC 组织 Unity 合作玩法的权威状态。"
group: 联网与回滚
order: 3
checked: '2026-12-09'
---

# PurrNet

以网络对象、同步变量和 RPC 组织 Unity 合作玩法的权威状态。

## 适用场景

共享宝箱的当前状态要给后来加入的玩家看，已发生的拾取声只需播放给当时在场的人。

## 接入与责任边界

基础包中让服务器维护网络对象与 SyncVar，用 ServerRpc 表达拾取意图。迟加入者读取观察范围内对象的初始状态。需要及时响应的本地角色再接入单独安装的 PurrDiction 扩展，使用可重演的输入与状态。

拾取资格和只发一次奖励由房间规则定义。PurrDiction 是独立的预测扩展，基础对象复制、观察者和对局权限仍需配置。

## 原型验收

让两人同时移动并抢同一宝箱，晚加入的第三人只看到最终归属。启用预测后迟送输入，验证移动收敛且奖励不重发。

## 哪些玩法与技术用到

<!-- map:start -->

- [小队合作 PvE](../genres/coop.md)　用服务器持有的同步变量验证战利品归属。
- [服务器权威](../techniques/authority.md)　用服务端写入的共享状态校验迟加入。
- [移动预测与校正](../techniques/prediction.md)　评估另装 PurrDiction 后预测对象的重演能力。
- [状态同步与快照复制](../techniques/state-sync.md)　用共享状态和观察者机制实现宝箱迟加入。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [35acfe63c8](https://github.com/PurrNet/PurrNet/tree/35acfe63c8c039a120af673650a15fcdd1e076fc) 为准，许可见[MIT](https://github.com/PurrNet/PurrNet/blob/35acfe63c8c039a120af673650a15fcdd1e076fc/LICENSE)。

[PurrDiction 安装与包边界](https://purrnet.dev/docs/client-side-prediction/installation) · [三种 Unity 联机框架对照](../guides/unity-networking.md)
