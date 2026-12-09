# 维护指南

正文使用中文，条目 ID 使用稳定的英文短名。技术页解释一个机制，类型页记录这个机制在具体玩法中的选择与验证。

## 新增一种游戏类型

1. 复制仓库 `templates/genre.md` 到 `docs/genres/<id>.md`。文件名和 frontmatter 中的 ID 一致，且与所有技术及玩法 ID 均不同。
2. 写明要实现的平台、模式与持久化行为。在 `tech` 中用已有技术 ID 声明关系。用 `core` 标记该示例的核心依赖，用 `conditional` 说明在什么需求下才引入。每项的 `reason` 写清玩法中的具体用途。
3. 用文字和 Mermaid 表达同一条操作链。每个失败案例写出复现条件、观察量和通过标准。引擎选型写明替代路线的触发条件，引用官方文档或上游仓库，并填写 `checked`。
4. 运行 `npm run sync`、`npm test` 和 `npm run build`。提交条目以及自动刷新的 README、类型页与技术页索引。首页矩阵与侧栏从 frontmatter 生成。

## 新增或更新技术

复制 `templates/technique.md` 到 `docs/techniques/<id>.md`。复用既有分类，或通过 `group` 开辟新分类。在使用该技术的类型页添加关系；运行同步命令后，技术页将列出所有关联玩法及原因。更新框架能力时核对实际文档版本，调整适用条件和核对日期。

## 预览与发布

`npm run dev` 启动开发预览；`npm run build` 输出静态文件到 `docs/.vitepress/dist`，`npm run preview` 预览成品。页面使用项目路径 `/GameTechMap/`。首次发布在 GitHub 仓库的 Settings → Pages 选择 GitHub Actions。主分支与 Pull Request 都会执行测试和生产构建，主分支构建通过后发布网站。
