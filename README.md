# GameTechMap · 游戏开发技术地图

[打开网页版技术地图](https://frank153085.github.io/GameTechMap/)

从玩法找到核心系统、引擎选型和可以动手验证的原型。先选一个类型，看一次操作如何经过规则、模拟和表现；再沿技术链接比较它在其他玩法中的用法。

**核心**表示示例玩法成立所需的能力。**按需**条目给出触发条件，例如加入在线对局、支持中途读档或扩大地图。每篇指南列出项目假设、验证步骤和技术资料。

## 选型对照

- [帧同步和状态同步怎么选](docs/guides/sync-models.md) · 同一条迟到的减速指令，两种不同的结算过程。
- [Unity 联机框架对照](docs/guides/unity-networking.md) · 用双人移动、争抢拾取、第三人迟加入比较三种实现。
- [资源与配置更新](docs/techniques/asset-updates.md) · 跟随一把新武器从导表到发布、恢复与回退。

## 本地阅读与维护

使用 Node.js 22 或更新版本。运行 `npm ci` 安装锁定的依赖，`npm run dev` 启动本地地图。运行 `npm run sync` 更新目录和双向链接，`npm test` 执行回归测试，`npm run build` 校验并输出静态站。新增条目见[维护指南](docs/contributing.md)。

<!-- map:start -->

## 游戏类型

- [三消／益智](docs/genres/match-three.md)　验证一次交换的连锁结算与动画是否始终一致。
- [平台跳跃](docs/genres/platformer.md)　把输入缓冲、落地判定和平台运动做成可重复的动作手感。
- [Roguelike](docs/genres/roguelike.md)　分开处理地图生成、本局道具组合和跨局解锁。
- [动作 RPG](docs/genres/action-rpg.md)　将招式窗口、资源消耗与命中表现对齐。
- [模拟经营](docs/genres/management.md)　让生产、库存和读档共享一条可核对的模拟时间线。
- [塔防](docs/genres/tower-defense.md)　把寻路、索敌、命中和减速放进同一波次时间线。
- [回合制卡牌](docs/genres/turn-card.md)　固定出牌顺序、连锁触发和各玩家能看到的信息。
- [小队合作 PvE](docs/genres/coop.md)　统一怪物、掉落和中途加入时的世界状态。
- [竞技射击](docs/genres/shooter.md)　在移动预测、服务器命中裁定和掩体体验之间取舍。
- [竞速](docs/genres/racing.md)　验证车辆手感、检查点顺序和跨端纠偏。
- [格斗](docs/genres/fighting.md)　先建立可逐帧验证的对战核心，在线模式再接入回滚。
- [即时战略 RTS](docs/genres/rts.md)　用命令驱动单位，并验证寻路与生产能跨端重现。
- [英雄对战 MOBA](docs/genres/moba.md)　让服务器技能裁定、兵线和战争迷雾共享一致的可见性。
- [生存沙盒](docs/genres/survival.md)　分离按需加载的基础世界、玩家改动和网络可见区域。
- [MMORPG](docs/genres/mmorpg.md)　区分地图进程中的即时状态与背包、交易的持久账本。
- [放置养成](docs/genres/idle.md)　用可信时钟计算离线收益，让一次领取只入账一次。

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

<!-- map:end -->
