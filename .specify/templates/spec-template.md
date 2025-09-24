# 功能规格：[功能名称]

**功能分支**: `[###-功能名称]`  
**创建**: [日期]  
**状态**: 草稿  
**输入**: 用户描述："$ARGUMENTS"

## 执行流程 (main)
```
1. 从输入解析用户描述
   → 如果为空：ERROR "未提供功能描述"
2. 从描述中提取关键概念
   → 识别：参与者、操作、数据、约束
3. 对于每个不清楚的方面：
   → 标记为 [NEEDS CLARIFICATION: 具体问题]
4. 填充用户场景和测试部分
   → 如果没有清楚的用户流程：ERROR "无法确定用户场景"
5. 生成功能需求
   → 每个需求必须可测试
   → 标记模糊需求
6. 识别关键实体（如果涉及数据）
7. 运行审查清单
   → 如果有 [NEEDS CLARIFICATION]：WARN "规格有不确定性"
   → 如果发现实现细节：ERROR "删除技本细节"
8. 返回：SUCCESS（规格已准备好进行计划）
```

---

## ⚡ 快速指南
- ✅ 专注于用户需要什么和为什么
- ❌ 避免如何实现（没有技术堆栈、API、代码结构）
- 👥 为业务利益相关者而非开发人员编写

### 部分要求
- **必选部分**：每个功能都必须完成
- **可选部分**：仅在与功能相关时包含
- 当某个部分不适用时，完全删除它（不要留作"N/A"）

### AI 生成
从用户提示创建此规格时：
1. **标记所有模糊之处**：对于任何您需要做的假设，使用 [NEEDS CLARIFICATION: 具体问题]
2. **不要猜测**：如果提示没有指定某些东西（例如，“登录系统”没有认证方法），请标记它
3. **像测试人员一样思考**：每个模糊的需求都应该在“可测试和明确”清单项目中失败
4. **常见的不够明确的领域**：
   - 用户类型和权限
   - 数据保留/删除政策  
   - 性能目标和规模
   - 错误处理行为
   - 集成需求
   - 安全/合规需求

---

## 用户场景和测试 *(必选)*

### 主要用户故事
[用简单语言描述主要用户旅程]

### 验收场景
1. **给定** [初始状态]，**当** [操作]，**那么** [预期结果]
2. **给定** [初始状态]，**当** [操作]，**那么** [预期结果]

### 边界情况
- 当[边界条件]时会发生什么？
- 系统如何处理[错误场景]？

## 需求 *(必选)*

### 功能需求
- **FR-001**: 系统必须[特定能力，例如“允许用户创建账户”]
- **FR-002**: 系统必须[特定能力，例如“验证电子邮件地址”]  
- **FR-003**: 用户必须能够[关键交互，例如“重置密码”]
- **FR-004**: 系统必须[数据需求，例如“持久化用户首选项”]
- **FR-005**: 系统必须[行为，例如“记录所有安全事件”]

*标记不清楚需求的示例：*
- **FR-006**: 系统必须通过 [NEEDS CLARIFICATION: 未指定认证方法 - 邮箱/密码、SSO、OAuth?] 对用户进行认证
- **FR-007**: 系统必须保留用户数据 [NEEDS CLARIFICATION: 未指定保留期间]

### 关键实体 *(如果功能涉及数据则包含)*
- **[实体 1]**: [它代表什么，没有实现的关键属性]
- **[实体 2]**: [它代表什么，与其他实体的关系]

---

## Review & Acceptance Checklist
*GATE: Automated checks run during main() execution*

### Content Quality
- [ ] No implementation details (languages, frameworks, APIs)
- [ ] Focused on user value and business needs
- [ ] Written for non-technical stakeholders
- [ ] All mandatory sections completed

### Requirement Completeness
- [ ] No [NEEDS CLARIFICATION] markers remain
- [ ] Requirements are testable and unambiguous  
- [ ] Success criteria are measurable
- [ ] Scope is clearly bounded
- [ ] Dependencies and assumptions identified

---

## Execution Status
*Updated by main() during processing*

- [ ] User description parsed
- [ ] Key concepts extracted
- [ ] Ambiguities marked
- [ ] User scenarios defined
- [ ] Requirements generated
- [ ] Entities identified
- [ ] Review checklist passed

---
