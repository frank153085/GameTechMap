# 维护指南

正文使用中文，条目 ID 使用稳定的英文短名。技术页解释一个机制，类型页记录这个机制在具体玩法中的选择与验证。

## 新增一种游戏类型

1. 复制仓库 `templates/genre.md` 到 `docs/genres/<id>.md`。文件名和 frontmatter 中的 ID 一致，且与所有技术及玩法 ID 均不同。
2. 写明要实现的平台、模式与持久化行为。在 `tech` 中用已有技术 ID 声明关系。用 `core` 标记该示例的核心依赖，用 `conditional` 说明在什么需求下才引入。每项的 `reason` 写清玩法中的具体用途。
3. 用文字和 Mermaid 表达同一条操作链。每个失败案例写出复现条件、观察量和通过标准。引擎选型写明替代路线的触发条件，引用官方文档或上游仓库，并填写 `checked`。
4. 运行 `npm run sync`、`npm test` 和 `npm run build`。提交条目以及自动刷新的 README、类型页与技术页索引。首页矩阵与侧栏从 frontmatter 生成。

## 写给第一次做游戏的读者

在玩法的 `starter` 中填写玩家想做的动作（`intent`）及首页分组（`group`）。沿用“解题与规划”“移动与交手”“探索与积累”“与其他玩家同场”，也可以按新玩法的主要动作新增分组。`focus` 从下面四项判断中选出最影响这个例子的一至两项。`now` 写首版的功能和观察结果，`upgrade` 写改变选择的具体条件，`later` 写可以推迟的系统。

在开篇用两个具体情境解释一次玩家操作，以及改变一条规则会多出什么责任。例如固定路线塔防沿路点移动，允许堵路才需要检查连通性。在“四项判断”前写清后续架构图针对哪种变体。文末三项取舍、首页入口和 GitHub 目录会随同步更新。

## 填写四项判断

在玩法 frontmatter 的 `dimensions` 中填写 `feedback`、`simulation`、`authority` 和 `persistence`。每项的 `text` 用一个具体操作说明取舍，`topic` 指向帮助实施这一决定的技术 ID。网页横向比较和 Markdown 的四问由同一份字段生成；手写正文放在生成标记之外。

## 框架与双向引用

复制仓库的 `templates/framework.md` 到 `docs/frameworks/<id>.md`，填写分组、接入方式、责任边界和一个可以观察结果的原型。用固定版本或提交链接标记核对范围，附该版本许可原文；扩展包、付费功能和实验特性写明发行边界。

在实际使用该框架的玩法页或技术页 frontmatter 中声明可选的引用列表。例如：

```yaml
frameworks:
  - id: luban
    reason: 导出武器定义，并验证表间引用。
```

运行 `npm run sync` 后检查该页的“可选框架”、框架页的反查和 README 目录。提交生成结果即可让 GitHub 阅读与网页数据一致。

## 新增或更新技术

复制 `templates/technique.md` 到 `docs/techniques/<id>.md`。复用既有分类，或通过 `group` 开辟新分类。在使用该技术的类型页添加关系；运行同步命令后，技术页将列出所有关联玩法及原因。更新框架能力时核对实际文档版本，调整适用条件和核对日期。

## 预览与发布

`npm run dev` 启动开发预览；`npm run build` 输出静态文件到 `docs/.vitepress/dist`，`npm run preview` 预览成品。页面使用项目路径 `/GameTechMap/`。首次发布在 GitHub 仓库的 Settings → Pages 选择 GitHub Actions。主分支与 Pull Request 都会执行测试和生产构建，主分支构建通过后发布网站。

## 维护功能路线和矩阵条件

在 `docs/features` 新增独立 Markdown 页面，填写稳定 ID、标题、摘要、分组、顺序及核对日期。用一个玩家动作串起至少两个既有专题，给出一次可观察的验收，并附上资料。同步后会进入首页功能入口、侧栏和 GitHub 目录。

玩法可选填 `baseline` 与 `conditions`，参考塔防。每个条件有唯一 ID、标签和开关两种解释。受影响的技术用 `level: conditional`、`when`、`reason` 和 `activeReason` 指明何时成为核心。在想展示玩法条件的位置放置 `conditions:start` 与 `conditions:end` 的 HTML 注释。基础玩法、矩阵选中理由和文章均来自这些字段。普通技术继续仅填写级别和理由，矩阵通过稳定的 `tech-<id>` 锚点定位文章条目。
