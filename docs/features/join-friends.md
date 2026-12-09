---
id: join-friends
title: "让好友中途加入正在进行的游戏"
summary: "把允许入场、发送当前世界和播放新事件分开验证。"
group: 组合玩法
order: 3
checked: '2026-12-09'
---

# 让好友中途加入正在进行的游戏

队友开完宝箱后再邀请第三人。新玩家需要知道箱子已空、钥匙在谁手里，并从此刻开始接收新的变化。

1. **现在能否入场？** 房间记录当前阶段、名额和加入者身份。为“副本已结束”和“正在准备数据”提供不同的可见结果。[房间与对局生命周期](../techniques/sessions.md)
2. **先看到哪个世界？** 房主或服务器确认当前实体与物品归属。加入者先拿到这一时刻的完整状态，再按顺序应用期间发生的变化。[小队合作 PvE](../genres/coop.md) · [状态同步](../techniques/state-sync.md)
3. **哪些东西可以播放一次就结束？** 箱子的空满需要恢复，早已播完的开箱音效可以跳过。若是隐藏手牌，只发送加入者有权看见的部分。[兴趣管理](../techniques/interest.md)

**怎样验收？** 让第三人在领取前后各进一次，再让他掉线重连。三人最终看到同一位持有者，只有成功领取者得到一次奖励。在 Unity 中可用同一道题对照三种框架，在 Unreal 中可从属性复制核对当前值。[Unity 联机框架对照](../guides/unity-networking.md) · [Unreal 属性复制](https://dev.epicgames.com/documentation/en-us/unreal-engine/replicate-actor-properties-in-unreal-engine)
