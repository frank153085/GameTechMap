# PurrNet、FishNet 和 Mirror 怎么选

用同一个 Unity 合作副本评估三个候选。两人移动并抢一件掉落物，服务器只允许一次归属变更。之后第三人进入，能看见当前持有者。先验证基本状态复制，再单独引入预测，才能看出问题出在哪一层。

| 观察点 | PurrNet | FishNet | Mirror |
|---|---|---|---|
| 移动与预测 | 基础包同步对象；角色需要预测时另装兼容的 PurrDiction | 基础移动可先复制；需要预测时实现 Replicate 输入与 Reconcile 状态 | NetworkTransform 用快照插值显示远端；通用预测按上游实验状态单独评估 |
| 同时拾取 | ServerRpc 提交请求，服务器维护归属 SyncVar | ServerRpc 提交请求，服务端写入同步类型 | Command 提交请求，服务端写入 SyncVar |
| 第三人加入 | 检查进入观察范围后获得的初始同步值 | 检查观察者新增时的对象基线与同步字段 | 检查生成对象时应用的 SyncVar 与可见集合 |
| 容易混淆的边界 | PurrDiction 的预测对象及状态有独立接入流程 | 官方将用于历史碰撞查询的 ColliderRollback 标为 Pro；它与本地移动重演职责不同 | 远端插值和本地预测用不同实验测量，不能从移动画面平滑推断本地输入已得到校正 |

## 一份可复用的验收记录

1. **移动。** 给本地角色一串有编号的输入，迟送确认包。分别记录本地第一次响应、最后确认输入及冻结后的最终位置；在对手端检查插值轨迹。
2. **争抢。** 两端先后抵达拾取范围，并交换请求到达顺序。服务器按约定规则选定唯一持有者，三端最终归属一致。临时提示和拾取音效不参与资产写入。
3. **迟加入。** 第三人加入后先收到当前实体和归属基线，再接受之后的变化。检查加入前的奖励没有重发；再移出观察范围并返回，确认状态没有退回初始值。

只需要协作移动与拾取时，优先比较上述三个用例的基础实现及现场调试成本。必须预测物理角色时，再对照实际选用版本的重演接口与目标平台表现。射击要查询历史碰撞体时，另列延迟补偿的实现和发行条件。

[查看 PurrNet 的固定提交与发行边界](../frameworks/purrnet.md) · [查看 FishNet](../frameworks/fishnet.md) · [查看 Mirror](../frameworks/mirror.md) · [返回状态同步专题](../techniques/state-sync.md)

资料见 [PurrDiction](https://purrnet.dev/docs/client-side-prediction)、[FishNet 预测](https://fish-networking.gitbook.io/docs/guides/features/prediction/creating-code/controlling-an-object)、[FishNet ColliderRollback](https://fish-networking.gitbook.io/docs/fishnet-building-blocks/components/colliderrollback) 和 [Mirror 预测说明](https://mirror-networking.gitbook.io/docs/manual/general/client-side-prediction)。
