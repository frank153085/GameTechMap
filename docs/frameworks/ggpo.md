---
id: ggpo
title: "GGPO"
summary: "根据远端输入的迟到与纠正，调度战斗模拟的快照恢复和重演。"
group: 联网与回滚
order: 10
checked: '2026-12-09'
---

# GGPO

根据远端输入的迟到与纠正，调度战斗模拟的快照恢复和重演。

## 适用场景

双人格斗的本地按键要及时反馈，且完整战斗核心能够按单个逻辑帧重现。

## 接入与责任边界

GGPO 是原生 SDK，宿主实现保存、加载及推进一帧等回调。Unity 需要与目标平台匹配的原生插件和托管绑定；Unreal 可用 C++ 模块包装。渲染与输入采集须能独立于重演运行。

快照要包含随机状态、事件队列和计时器。引擎物理的确定性、声音去重与跨平台数值一致性都由游戏验证。

## 原型验收

同一段输入先离线正确回放，再使一方防御指令晚到。重演追平后比较逐帧摘要，并验证普通命中未重复播放。

## 哪些玩法与技术用到

<!-- map:start -->

- [格斗](../genres/fighting.md)　让延迟输入驱动战斗快照恢复与单帧重演。
- [确定性回滚](../techniques/rollback.md)　适配保存、恢复和重演回调以验证迟到输入。
- [帧同步（确定性锁步）](../techniques/lockstep.md)　在线输入预测可叠加在逐帧确定性模拟上。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [7ddadef854](https://github.com/pond3r/ggpo/tree/7ddadef8546a7d99ff0b3530c6056bc8ee4b9c0a) 为准，许可见[MIT](https://github.com/pond3r/ggpo/blob/7ddadef8546a7d99ff0b3530c6056bc8ee4b9c0a/LICENSE)。

[上游开发指南](https://github.com/pond3r/ggpo/blob/master/doc/DeveloperGuide.md)
