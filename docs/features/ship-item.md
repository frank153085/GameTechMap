---
id: ship-item
title: "上线后给玩家加一件新道具"
summary: "沿着物品定义、资源下载和旧存档找回三个环节检查一次发布。"
group: 组合玩法
order: 4
checked: '2026-12-09'
---

# 上线后给玩家加一件新道具

新火剑有一个物品 ID、一套效果和一个模型。发布途中断网以及回退版本时，玩家都应该知道自己拥有哪把剑。

1. **先约定新数据谁能读。** 配置给出稳定的物品与效果 ID，校验客户端是否认识相应字段和效果类型。如果新效果需要新代码，先处理客户端版本要求。[内容配置](../techniques/content.md) · [Luban](../frameworks/luban.md)
2. **一次启用整批内容。** 下载并校验模型、图标和配置的依赖。全部就绪再切换活动清单，失败时继续使用完整的旧版本。Unity 可评估 YooAsset，Unreal 可参考分块打包与补丁部署。[资源与配置更新](../techniques/asset-updates.md) · [YooAsset](../frameworks/yooasset.md)
3. **已经获得的装备怎么留住？** 背包保存物品 ID。若回退后旧版缺少展示资源，保留归属并显示约定的占位，恢复新版后重新显示火剑。[动作 RPG](../genres/action-rpg.md) · [存档与恢复](../techniques/save.md)

**怎样验收？** 先在下载一半时重进，再让已获得火剑的玩家经历回退和恢复。记录生效的清单版本、显示结果和背包数量，最后必须仍然只有一把剑。[Unity 内容更新构建](https://docs.unity3d.com/Packages/com.unity.addressables@1.21/manual/content-update-builds-overview.html)
