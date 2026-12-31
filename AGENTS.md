<!-- specdesk:governance:start -->
## SpecDesk 项目治理

- 若无法读取必要文件，先说明所需材料。若无法写入，提供可应用的补丁或完整文件内容，并注明尚未执行的步骤。
- 重要变更先写 OpenSpec 提案、设计、规范与任务，再实现。
- 需求变更写到 `openspec/changes/`，正式需求写到 `openspec/specs/`。
- 处理需求、规范、架构或开发任务前，若存在，查看 `openspec/specdesk/settings/skills.yaml`；只按仓库相对路径读取已启用且适用的 `openspec/specdesk/skills/<skill-id>/SKILL.md`，不按名称加载全局同名版本。
- 架构：`openspec/specdesk/architecture/`；架构决策记录：`openspec/specdesk/adr/`。
- 重要架构变化新增快照。除非用户明确授权，不修改、不删除、不重命名已有基线和历史快照。当前架构说明不是历史快照。
- 正式版本按版本号留档，未发版的重要变化记录为里程碑，不虚构版本号。
- 严格校验：`specdesk openspec validate <变更 ID> --strict`。
<!-- specdesk:governance:end -->
