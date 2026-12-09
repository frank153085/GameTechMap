---
id: messagepack
title: "MessagePack-CSharp"
summary: "以显式数据契约编码 C# 消息和存档快照。"
group: 客户端工程
order: 9
checked: '2026-12-09'
---

# MessagePack-CSharp

以显式数据契约编码 C# 消息和存档快照。

## 适用场景

生产队列、角色或对局快照需要在 C# 端快速编解码，并能跨版本读取。

## 接入与责任边界

给持久字段分配稳定键，建立小型版本样本。Unity 在目标 IL2CPP 构建验证生成的 formatter 和 resolver。Unreal C++ 若要互通，应使用兼容解码器，对齐键、扩展类型和数值范围。

序列化器负责有类型数据与字节间的转换。传输、消息顺序、存档原子性及字段的玩法含义由上层处理。

## 原型验收

用旧读取器读增加可选字段的新档，再用新读取器读缺字段的旧档。核对库存与在制时间；废弃字段的编号不能重新分配给不同含义。

## 哪些玩法与技术用到

<!-- map:start -->

- [模拟经营](../genres/management.md)　用稳定键编码生产任务快照并做旧档回放。
- [存档与恢复](../techniques/save.md)　评估版本化存档的编解码与字段兼容。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [bcee099557](https://github.com/Cysharp/MessagePack-CSharp/tree/bcee099557bfe67f1ab86fcdf6fc0525446e8c3c) 为准，许可见[MIT（项目主许可证）](https://github.com/Cysharp/MessagePack-CSharp/blob/bcee099557bfe67f1ab86fcdf6fc0525446e8c3c/LICENSE)。
