---
id: yooasset
title: "YooAsset"
summary: "为 Unity 构建资源包与清单，按版本下载、缓存并加载依赖。"
group: 配置与交付
order: 2
checked: '2026-12-09'
---

# YooAsset

为 Unity 构建资源包与清单，按版本下载、缓存并加载依赖。

## 适用场景

活动上线一把武器时，希望复用设备上的旧文件，只下载发生变化的依赖。

## 接入与责任边界

在编辑器设置资源收集与打包规则，为目标平台构建包和清单。运行时初始化资源包、取得目标版本、更新清单并下载所需文件，最后按资源键加载。与 Addressables 对照时用相同的分组和资源变化测量下载量。

它服务于 Unity。业务发布仍要决定配置兼容、CDN 文件可用性、旧句柄释放和何时切换活动批次；Unreal 对应路线见资源更新专题。

## 原型验收

改一张图标，中断下载后重新启动。检查武器模型和配置保持在同一可用批次，并记录下载器复用了哪些文件。

## 哪些玩法与技术用到

<!-- map:start -->

- [动作 RPG](../genres/action-rpg.md)　上线新武器时按清单交付图标、模型及依赖。
- [生存沙盒](../genres/survival.md)　按版本交付区块依赖，玩家建造差量另存。
- [放置养成](../genres/idle.md)　活动资源需与可读取的配置版本一起启用。
- [内容配置](../techniques/content.md)　将生成数据和资源清单在兼容批次启用。
- [世界分块与流式加载](../techniques/streaming.md)　用资源包向流送器提供已安装的区块依赖。
- [资源与配置更新](../techniques/asset-updates.md)　构建分包和清单，下载并校验候选版本。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [8cb910de89](https://github.com/tuyoogame/YooAsset/tree/8cb910de899050d95b01644e7a3bd7a643f226c0) 为准，许可见[Apache-2.0](https://github.com/tuyoogame/YooAsset/blob/8cb910de899050d95b01644e7a3bd7a643f226c0/LICENSE)。

[上游资源构建指南](https://www.yooasset.com/docs/guide-editor/AssetBundleBuilder)
