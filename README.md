# GameTechMap · 游戏开发技术地图

[打开网页版技术地图](https://frank153085.github.io/GameTechMap/)

第一次做游戏，可以从下方选一个想让玩家做的动作。每篇先讲支撑这个动作的功能和容易出错的地方，再看 Unity、Unreal 与可选框架能承担什么。想先弄清输入、规则、表现与存档的分工，可以读[第一次读技术地图](docs/guides/getting-started.md)。

**核心**表示示例玩法成立所需的能力。**按需**条目给出触发条件，例如加入在线对局、支持中途读档或扩大地图。每篇指南列出项目假设、验证步骤和技术资料。

[在网页矩阵组合塔防条件](https://frank153085.github.io/GameTechMap/?view=matrix) · [试试固定路线双人塔防的选型题](docs/genres/tower-defense.md#用自己的方案验收) · [比较候选框架与可组合的职责](docs/guides/framework-choices.md)

## 选型对照

- [帧同步和状态同步怎么选](docs/guides/sync-models.md) · 同一条迟到的减速指令，两种不同的结算过程。
- [Unity 联机框架对照](docs/guides/unity-networking.md) · 用双人移动、争抢拾取、第三人迟加入比较三种实现。
- [资源与配置更新](docs/techniques/asset-updates.md) · 跟随一把新武器从导表到发布、恢复与回退。

## 本地阅读与维护

使用 Node.js 22 或更新版本。运行 `npm ci` 安装锁定的依赖，`npm run dev` 启动本地地图。运行 `npm run sync` 更新目录和双向链接，`npm test` 执行回归测试，`npm run build` 校验并输出静态站。新增条目见[维护指南](docs/contributing.md)。

<!-- map:start -->

## 按功能找

- [抽一张牌，让冰塔减速更久](docs/features/stack-effects.md)　用卡牌升级冰塔，串起出牌顺序、效果叠加和旧档恢复。
- [退出游戏，下次从这里接着玩](docs/features/resume-progress.md)　先选择恢复时刻，再决定哪些状态必须一起保存。
- [让好友中途加入正在进行的游戏](docs/features/join-friends.md)　把允许入场、发送当前世界和播放新事件分开验证。
- [上线后给玩家加一件新道具](docs/features/ship-item.md)　沿着物品定义、资源下载和旧存档找回三个环节检查一次发布。
- [游戏卡了，我先看哪里？](docs/features/frame-time.md)　用同一波敌人分别改变显示与索敌，找到下一次该量什么。
- [按键之后，玩家怎么知道发生了什么？](docs/features/player-feedback.md)　让预览、等待和拒绝原因分别可见，兼顾静音与辨色困难的玩家。

## 游戏类型

- [交换两颗棋子，触发连锁消除](docs/genres/match-three.md) · 三消／益智
- [跳过沟壑，稳稳落在移动平台上](docs/genres/platformer.md) · 平台跳跃
- [推开下一扇门，每局探索不同的地牢](docs/genres/roguelike.md) · Roguelike
- [挥剑击中敌人，再翻滚躲开反击](docs/genres/action-rpg.md) · 动作 RPG
- [让工厂把原料变成商品，关掉后再接着生产](docs/genres/management.md) · 模拟经营
- [摆下炮塔，守住一条路](docs/genres/tower-defense.md) · 塔防
- [打出一张牌，让几个效果依次生效](docs/genres/turn-card.md) · 回合制卡牌
- [和朋友一起开宝箱，邀请第三个人中途加入](docs/genres/coop.md) · 小队合作 PvE
- [按下射击立刻看到反馈，还能与对手核对命中](docs/genres/shooter.md) · 竞技射击
- [跑完一圈，看看自己快在哪里](docs/genres/racing.md) · 竞速
- [看准空当出拳，挡住对手的反击](docs/genres/fighting.md) · 格斗
- [框选一队士兵，让他们一起穿过路口](docs/genres/rts.md) · 即时战略 RTS
- [和队友守线，在草丛边抓住对手](docs/genres/moba.md) · 英雄对战 MOBA
- [砍树盖一间屋，下次回来继续住](docs/genres/survival.md) · 生存沙盒
- [进城交易，再带着同一件装备进入副本](docs/genres/mmorpg.md) · MMORPG
- [睡一觉回来，领取这段时间积累的收益](docs/genres/idle.md) · 放置养成

## 共用技术

- [内容配置](docs/techniques/content.md)　用稳定 ID 连接共享定义与每局状态。
- [技能与状态效果](docs/techniques/effects.md)　明确每次效果的来源、层数、时钟与移除条件。
- [回合与事件队列](docs/techniques/turns.md)　把一次玩家操作展开成可解释、可回放的规则事件。
- [程序化生成](docs/techniques/generation.md)　用版本化种子生成基础世界，再叠加玩家改动。
- [角色运动与动作状态机](docs/techniques/motion.md)　在同一个逻辑步内选择合法动作，避免互相矛盾的位移与状态。
- [碰撞与物理](docs/techniques/physics.md)　为移动、接触与命中选择空间查询和模拟步。
- [动画与战斗表现](docs/techniques/animation.md)　让姿势、声音和粒子与玩法时序对齐。
- [AI 与寻路](docs/techniques/navigation.md)　将目标选择、全局路径和局部避让分开。
- [批量模拟](docs/techniques/batch.md)　对大量相似对象集中更新，用采样定位实际热点。
- [实例化绘制与远近细节](docs/techniques/rendering.md)　减少重复绘制提交和远景几何成本。
- [世界分块与流式加载](docs/techniques/streaming.md)　控制哪些区块的画面、碰撞和玩法数据必须就绪。
- [模拟时钟与离线推进](docs/techniques/time.md)　区分显示帧、逻辑步与真实经过时间。
- [服务器权威](docs/techniques/authority.md)　让客户端发送意图，由拥有状态的进程裁定结果。
- [移动预测与校正](docs/techniques/prediction.md)　本地先执行输入，收到权威快照后重演尚未确认的操作。
- [确定性回滚](docs/techniques/rollback.md)　预测缺失的远端输入，错误时恢复旧状态并重算。
- [帧同步（确定性锁步）](docs/techniques/lockstep.md)　各端在相同逻辑帧执行同一组命令，用输入带宽驱动大量实体。
- [兴趣管理与视野过滤](docs/techniques/interest.md)　按接收者生成对象和字段的可见集合。
- [房间与对局生命周期](docs/techniques/sessions.md)　规定何时可以加入、恢复控制、结束对局并发放结果。
- [存档与恢复](docs/techniques/save.md)　建立可以重建玩法状态的快照，明确写入时点和版本迁移。
- [事务与幂等结算](docs/techniques/transactions.md)　将资产变化和请求结果一起提交，令重试得到相同回执。
- [状态同步与快照复制](docs/techniques/state-sync.md)　权威端结算后复制可见状态，以基线、增量和确认序号处理迟加入与校正。
- [资源与配置更新](docs/techniques/asset-updates.md)　把资源包、配置结构与最低客户端版本作为一批可验证、可切换、可回退的内容交付。

## 框架索引

- [Luban](docs/frameworks/luban.md)　从结构定义和源表生成游戏配置及配套读取代码。
- [YooAsset](docs/frameworks/yooasset.md)　为 Unity 构建资源包与清单，按版本下载、缓存并加载依赖。
- [PurrNet](docs/frameworks/purrnet.md)　以网络对象、同步变量和 RPC 组织 Unity 合作玩法的权威状态。
- [FishNet](docs/frameworks/fishnet.md)　Unity 状态复制、观察者与 tick 预测可以分别接入同一副本。
- [Mirror](docs/frameworks/mirror.md)　用 Command、SyncVar 和快照插值串起权威房间中的输入与状态。
- [ET](docs/frameworks/et.md)　以 Unity 客户端与 C# 服务端的实体、消息和执行上下文组织在线世界。
- [Unity Game Framework](docs/frameworks/ugf.md)　用流程状态机和模块组件组织 Unity 客户端启动及场景切换。
- [UniTask](docs/frameworks/unitask.md)　在 Unity PlayerLoop 中编排异步操作、取消和生命周期。
- [MessagePack-CSharp](docs/frameworks/messagepack.md)　以显式数据契约编码 C# 消息和存档快照。
- [GGPO](docs/frameworks/ggpo.md)　根据远端输入的迟到与纠正，调度战斗模拟的快照恢复和重演。
- [Nakama](docs/frameworks/nakama.md)　提供账号、匹配、会话和可扩展的权威对局等游戏后端能力。
- [Agones](docs/frameworks/agones.md)　在 Kubernetes 上编排专用游戏服务器进程与分配。
- [Recast / Detour](docs/frameworks/recast.md)　生成导航网格，并在网格上查询可达多边形和路径。
- [Box2D](docs/frameworks/box2d.md)　为二维刚体、碰撞和空间查询提供原生模拟能力。
- [KBEngine-Nex](docs/frameworks/kbengine-nex.md)　以独立服务端运行共享世界的实体和空间，让 Unity 或 Unreal 客户端接收各自可见的变化。

<!-- map:end -->
