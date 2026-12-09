---
id: frame-time
title: "游戏卡了，我先看哪里？"
summary: "用同一波敌人分别改变显示与索敌，找到下一次该量什么。"
group: 排查问题
order: 5
checked: '2026-12-09'
---

# 游戏卡了，我先看哪里？

以手机塔防为例。先确定目标设备、画质、分辨率和目标帧率。假设目标是 60 帧，每帧约有 16.7 毫秒。这个预算只属于这次测试。帧率显示偶尔跌落时，也记录最长几帧发生了什么。

1. **留一条基线。** 在目标设备运行构建版本，预热后用同一关卡、同一随机种子与相同塔位重放敌人最密的一波。记录活跃敌人数、每波总时长、CPU 主线程的模拟耗时、GPU 帧耗时以及帧耗时的第 95 百分位。后者能看出较慢的那部分帧。Unity 可用 Profiler，Unreal 可用 Unreal Insights 对齐时间线。[Unity Profiler](https://docs.unity3d.com/6000.0/Documentation/Manual/Profiler.html) · [Unreal Insights](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine)
2. **只改画面。** 保持敌人数量、命中规则和索敌频率，关掉粒子绘制后重放。若 GPU 耗时下降，查看遮挡、透明叠画和材质。如果只看到 CPU 绘制提交变短，继续查提交批次。画面改善却仍有长帧时，把两者分开记录。[绘制与远近细节](../techniques/rendering.md)
3. **恢复画面，只改索敌。** 用同一路线临时降低查询频率，或回放已记录的目标选择，把实际查询移出测试。若 CPU 模拟耗时下降，继续量每次查询的候选数。若击倒数量也变了，恢复原规则再验证分区查询能否保持玩法结果。[批量模拟](../techniques/batch.md) · [塔防](../genres/tower-defense.md)
4. **两次变化都解释不了卡顿时。** 在最长一帧查资源加载、内存分配及等待。若本机画面稳定而远端角色跳动，再查快照到达间隔和网络校正。[世界分块与流式加载](../techniques/streaming.md) · [移动预测与校正](../techniques/prediction.md)

**保留什么证据？** 把基线和每个单独改动的采样放在一起，写明“在哪台设备、哪一波、哪个线程或 GPU 的哪段时间变了”。采用改动前，再核对同样输入下的命中、奖励和终局。
