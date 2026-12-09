---
id: asset-updates
title: 资源与配置更新
summary: 把资源包、配置结构与最低客户端版本作为一批可验证、可切换、可回退的内容交付。
group: 规则与内容
order: 22
checked: '2026-12-09'
frameworks:
  - id: luban
    reason: 生成武器数据和配套读取代码，验证表间引用及客户端兼容性。
  - id: yooasset
    reason: 构建分包和清单，下载并校验候选版本。
  - id: unitask
    reason: 把下载等待、界面取消与真实安装状态分开处理。
---

# 资源与配置更新

**一把新武器何时可以出现在背包里？** 当当前客户端能读它的定义、能解析它的模型和图标，且这份内容已成为激活版本时。联机游戏的物品归属仍由服务端确认。把资源交付到设备之后，场景何时载入它属于[世界分块与流式加载](streaming.md)。

## 跟随一把武器完成发布

1. **定义。** 策划表记录稳定武器 ID、效果 ID、模型键和图标键。Luban 校验表间引用，生成配置数据和配套读取代码。构建脚本再将资源键与实际打包目录交叉检查。若读取代码或玩法指令随之变更，随兼容客户端发布，并在内容清单记录最低版本。
2. **构建。** 按平台、依赖与更新频率拆包。把共享材质作为依赖；比较两次构建清单，确认改图标会令哪些包重新下载。保存内容批次、配置结构版本、包标识、大小与校验信息。
3. **发布。** 先将不可变版本的包、配置和清单上传至 CDN，验证目标区域能获取依赖，再更新指向候选批次的入口。旧版本继续可读，便于中途退出和回退。
4. **安装。** 客户端先判兼容性和可用空间，再比较本地缓存、补齐所需文件并校验。候选文件独立暂存。下载中断后优先复用已验证文件；单文件能否从字节偏移继续，取决于下载器和服务端支持。
5. **启用。** 在登录或返回大厅等安全点，整批切换活动指针并刷新配置及资源句柄。战斗中仍引用旧模型的实例可等到会话结束。失败时保留上一可用批次，把失败批次、缺失包和读表错误记录下来。

## 三条引擎路线

| 路线 | 可以复用什么 | 项目负责什么 |
|---|---|---|
| Unity Addressables | 远程 catalog、依赖加载、基于上次内容构建状态的更新流程 | 保存发布基线，选择更新限制与分组，协调配置和缓存启用时机 |
| Unity YooAsset | 资源包收集、包版本与清单、下载器和文件校验 | 配置 CDN、最低客户端版本、故障恢复、活动切换及灰度策略 |
| Unreal Cooking / Chunk | 按平台烘焙资源、分配 Chunk、生成与挂载补丁；兼容的 pak 路线可评估 ChunkDownloader | 核对目标平台和包格式，处理挂载优先级、已加载对象与存档兼容 |

[Luban](../frameworks/luban.md)处理配置产物与读取代码，[YooAsset](../frameworks/yooasset.md)处理 Unity 资源交付。适配新的原生代码、程序集或 AOT 能力需另行发布兼容程序；更新资源清单本身无法给旧程序增加这些能力。

## 原型验收

| 故障 | 实际操作与预期结果 |
|---|---|
| 下载中断 | 安装一半结束进程。重启后仍用旧活动清单；只补缺失或损坏的文件，全部校验后才切换。 |
| 清单先上线 | 让一个模型包暂时返回缺失。客户端显示可恢复的下载状态，禁止激活半套资源；文件恢复后重试成功。 |
| 旧端遇到新字段 | 用线上旧读取器加载候选数据。可选字段须按格式验证兼容；必需的新语义则拦截该批次，引导升级或继续用兼容内容。 |
| 回退后读取存档 | 玩家已获得新武器再切回旧批次。用稳定 ID 保留物品归属，以可识别的占位展示或保留兼容定义；切回新版应能恢复原物品。不可逆迁移前准备兼容读取或快照。 |

## 哪些玩法用到

<!-- map:start -->

- [动作 RPG](../genres/action-rpg.md) · 按需　允许客户端独立下载新武器和图标时配套发布资源与配置。
- [生存沙盒](../genres/survival.md) · 按需　新增地形资源需要在加载区块前安装兼容版本。
- [放置养成](../genres/idle.md) · 按需　在线发布活动道具时验证配置字段与资源清单能共同激活。

### 可选框架

- [Luban](../frameworks/luban.md)　生成武器数据和配套读取代码，验证表间引用及客户端兼容性。
- [YooAsset](../frameworks/yooasset.md)　构建分包和清单，下载并校验候选版本。
- [UniTask](../frameworks/unitask.md)　把下载等待、界面取消与真实安装状态分开处理。

<!-- map:end -->

## 资料

[Unity 内容更新构建](https://docs.unity3d.com/Packages/com.unity.addressables@1.21/manual/content-update-builds-overview.html) · [YooAsset 资源构建](https://www.yooasset.com/docs/guide-editor/AssetBundleBuilder) · [Unreal 补丁概览](https://dev.epicgames.com/documentation/en-us/unreal-engine/general-patching-information-in-unreal-engine) · [ChunkDownloader](https://dev.epicgames.com/documentation/en-us/unreal-engine/implementing-chunkdownloader-in-your-gameplay-in-unreal-engine)
