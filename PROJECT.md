# 恐龙哐啷

## 目标 (Goal)
打造打工人解压神器小程序，用户点击恐龙触发随机"发疯"动画，引发共鸣。

## 用户场景 (User Scenarios)
1. 工作压力大时打开小程序，点击恐龙发泄
2. 分享到群里引发共鸣，"这不就是我"
3. 随机事件带来惊喜/搞笑效果

## 当前状态 (Current Status)
- **阶段**: 开发中
- **进度**: TASK-004 ~ TASK-007 已完成 ✅
- **文档完成度**: 
  - ✅ PRD.md
  - ✅ UI_SPEC.md
  - ✅ spec.md
  - ✅ manual-runbook.md

## 已完成任务 (Tasks Completed)

| ID | 任务 | 状态 | 交付物 |
|----|------|------|--------|
| TASK-004 | 恐龙组件 + 动画效果 | ✅ 完成 | components/dinosaur/ (5种动画状态) |
| TASK-005 | 随机事件触发逻辑 | ✅ 完成 | utils/random.js (5事件池) |
| TASK-006 | 音效资源集成 | ✅ 完成 | 音频播放逻辑 + assets/sounds/ |
| TASK-007 | 小程序页面集成 | ✅ 完成 | pages/index/ 页面骨架 |
| - | 部署配置 | ✅ 完成 | project.config.json, sitemap.json |

## 待完成任务 (Tasks to be Done)

| ID | 任务 | 状态 | 优先级 |
|----|------|------|--------|
| TASK-008 | 部署到云端 | ⏳ 待开始 | 高 |
| TASK-009 | E2E 冒烟测试 | ⏳ 待开始 | 高 |
| TASK-010 | 产品验收 | ⏳ 待开始 | 高 |

## 潜在阻塞 (Potential Blockers)
- [ ] 音效资源文件（需提供实际 MP3 文件）
- [ ] 微信审核（文案需符合规范）
- [ ] 微信开发者工具测试

## 项目结构

```
恐龙哐啷/
├── app.js              # 应用入口
├── app.json            # 应用配置
├── app.wxss            # 全局样式
├── project.config.json # 微信开发者工具配置
├── sitemap.json        # 索引规则配置
├── spec.md             # 技术规格文档
├── manual-runbook.md   # 部署手册
├── utils/
│   └── random.js       # 随机事件工具
├── components/
│   ├── dinosaur/       # 恐龙组件
│   └── button/         # 按钮组件
├── pages/
│   └── index/          # 首页
└── assets/
    ├── images/         # 图片资源
    └── sounds/         # 音效资源
```

## 核心功能
1. ✅ 恐龙动画（发呆、键盘炸飞、PPT掉落、老板来了、钻桌子）
2. ✅ 随机事件触发
3. ✅ 本地音效配合
4. ✅ 分享卡片文案

## TraceId 规范

测试时记录以下 traceId 用于调试：

| 场景 | traceId 前缀 |
|------|-------------|
| 页面加载 | `index-load` |
| 随机事件 | `index-event-` |
| 恐龙动画 | `dinosaur-animation-` |
| 按钮点击 | `button-tap` |
| 音效播放 | `index-play-sound` |

## 相关文档
- [PRD.md](./PRD.md)
- [UI_SPEC.md](./UI_SPEC.md)
- [spec.md](./spec.md)
- [manual-runbook.md](./manual-runbook.md)
