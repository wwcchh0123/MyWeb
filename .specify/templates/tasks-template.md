# 任务：[功能名称]

**输入**: 来自 `/specs/[###-功能名称]/` 的设计文档
**先决条件**: plan.md (必需)、research.md、data-model.md、contracts/

## 执行流程 (main)
```
1. 从功能目录加载 plan.md
   → 如果未找到：ERROR "未找到实现计划"
   → 提取：技术堆栈、库、结构
2. 加载可选设计文档：
   → data-model.md：提取实体 → 模型任务
   → contracts/：每个文件 → 合约测试任务
   → research.md：提取决策 → 设置任务
3. 按类别生成任务：
   → 设置：项目初始化、依赖、linting
   → 测试：合约测试、集成测试
   → 核心：模型、服务、CLI 命令
   → 集成：数据库、中间件、日志
   → 打磨：单元测试、性能、文档
4. 应用任务规则：
   → 不同文件 = 标记 [P] 为并行
   → 相同文件 = 顺序（无 [P]）
   → 实现前的测试 (TDD)
5. 顺序编号任务 (T001, T002...)
6. 生成依赖图
7. 创建并行执行示例
8. 验证任务完整性：
   → 所有合约都有测试？
   → 所有实体都有模型？
   → 所有端点都已实现？
9. 返回：SUCCESS（任务已准备好执行）
```

## 格式：`[ID] [P?] 描述`
- **[P]**: 可并行运行（不同文件，无依赖）
- 在描述中包含确切的文件路径

## 路径约定
- **单个项目**: `src/`、`tests/` 位于仓库根目录
- **Web 应用**: `backend/src/`、`frontend/src/`
- **移动应用**: `api/src/`、`ios/src/` 或 `android/src/`
- 下面显示的路径假设为单个项目 - 根据 plan.md 结构调整

## 阶段 3.1：设置
- [ ] T001 按实现计划创建项目结构
- [ ] T002 使用 [framework] 依赖初始化 [language] 项目
- [ ] T003 [P] 配置 linting 和格式化工具

## 阶段 3.2：测试优先 (TDD) ⚠️ 必须在 3.3 之前完成
**关键：这些测试必须在任何实现之前编写并必须失败**
- [ ] T004 [P] Contract test POST /api/users in tests/contract/test_users_post.py
- [ ] T005 [P] Contract test GET /api/users/{id} in tests/contract/test_users_get.py
- [ ] T006 [P] Integration test user registration in tests/integration/test_registration.py
- [ ] T007 [P] Integration test auth flow in tests/integration/test_auth.py

## 阶段 3.3：核心实现（仅在测试失败后）
- [ ] T008 [P] User model in src/models/user.py
- [ ] T009 [P] UserService CRUD in src/services/user_service.py
- [ ] T010 [P] CLI --create-user in src/cli/user_commands.py
- [ ] T011 POST /api/users endpoint
- [ ] T012 GET /api/users/{id} endpoint
- [ ] T013 Input validation
- [ ] T014 Error handling and logging

## 阶段 3.4：集成
- [ ] T015 Connect UserService to DB
- [ ] T016 Auth middleware
- [ ] T017 Request/response logging
- [ ] T018 CORS and security headers

## 阶段 3.5：打磨
- [ ] T019 [P] Unit tests for validation in tests/unit/test_validation.py
- [ ] T020 Performance tests (<200ms)
- [ ] T021 [P] Update docs/api.md
- [ ] T022 Remove duplication
- [ ] T023 Run manual-testing.md

## 依赖
- 实现 (T008-T014) 之前的测试 (T004-T007)
- T008 blocks T009, T015
- T016 blocks T018
- Implementation before polish (T019-T023)

## 并行示例
```
# 同时启动 T004-T007：
Task: "在 tests/contract/test_users_post.py 中合约测试 POST /api/users"
Task: "在 tests/contract/test_users_get.py 中合约测试 GET /api/users/{id}"
Task: "在 tests/integration/test_registration.py 中集成测试注册"
Task: "在 tests/integration/test_auth.py 中集成测试认证"
```

## 注意事项
- [P] 任务 = 不同文件，无依赖
- 在实现之前验证测试失败
- 每个任务后提交
- 避免：模糊任务、相同文件冲突

## 任务生成规则
*在 main() 执行期间应用*

1. **来自合约**：
   - 每个合约文件 → 合约测试任务 [P]
   - 每个端点 → 实现任务
   
2. **来自数据模型**：
   - 每个实体 → 模型创建任务 [P]
   - 关系 → 服务层任务
   
3. **来自用户故事**：
   - 每个故事 → 集成测试 [P]
   - 快速开始场景 → 验证任务

4. **排序**：
   - 设置 → 测试 → 模型 → 服务 → 端点 → 打磨
   - 依赖阻塞并行执行

## 验证清单
*GATE：在返回之前由 main() 检查*

- [ ] 所有合约都有相应的测试
- [ ] 所有实体都有模型任务
- [ ] 所有测试都在实现之前
- [ ] 并行任务真正独立
- [ ] 每个任务指定确切的文件路径
- [ ] 没有任务修改与另一个 [P] 任务相同的文件