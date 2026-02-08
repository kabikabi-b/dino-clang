# 恐龙哐啷 - 技术规格文档

## 项目概述

- **项目名称**: 恐龙哐啷
- **类型**: 微信小程序
- **目标**: 打工人解压神器
- **基础库版本**: >= 2.19.0

## 技术栈

- **框架**: 微信小程序原生框架
- **样式**: WXSS
- **逻辑**: JavaScript
- **模板**: WXML

## 项目结构

```
恐龙哐啷/
├── app.js              # 应用入口
├── app.json            # 应用配置
├── app.wxss            # 全局样式
├── project.config.json # 微信开发者工具配置
├── sitemap.json        # 索引规则配置
├── manual-runbook.md   # 部署手册
├── utils/
│   └── random.js       # 随机事件工具
├── components/
│   ├── dinosaur/       # 恐龙组件
│   │   ├── dinosaur.js
│   │   ├── dinosaur.json
│   │   ├── dinosaur.wxml
│   │   └── dinosaur.wxss
│   └── button/         # 按钮组件
│       ├── button.js
│       ├── button.json
│       ├── button.wxml
│       └── button.wxss
├── pages/
│   └── index/          # 首页
│       ├── index.js
│       ├── index.json
│       ├── index.wxml
│       └── index.wxss
└── assets/
    ├── images/         # 图片资源
    └── sounds/         # 音效资源
```

## 核心模块

### 1. 随机事件模块 (utils/random.js)

**功能**: 管理5种随机事件

**事件列表**:
| ID | 名称 | 动画 | 文案 | 音效 |
|----|------|------|------|------|
| stare | 发呆 | stare | 恐龙也不知道自己在干嘛 | stare.mp3 |
| explode | 键盘炸飞 | explode | 键盘: 没想到吧 | explode.mp3 |
| fall | PPT掉落 | fall | PPT 自己跳楼了 | fall.mp3 |
| behave | 装乖 | behave | 乖得像个PPT | behave.mp3 |
| hide | 钻桌底 | hide | 恐龙遁了 | hide.mp3 |

**API**:
- `getRandomEvent(options)`: 获取随机事件
- `getAllEvents()`: 获取所有事件

### 2. 恐龙组件 (components/dinosaur/)

**Props**:
| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| action | String | 'stare' | 当前动画状态 |
| size | String | 'medium' | 尺寸 (small/medium/large) |

**Events**:
| 事件 | 参数 | 说明 |
|------|------|------|
| tap | - | 点击恐龙 |
| animationend | { action } | 动画结束 |

**动画状态**:
- `stare`: 发呆（眼睛移动 + 轻微呼吸）
- `explode`: 键盘炸飞（震动 + 爆炸效果）
- `fall`: PPT掉落（倾斜倒下）
- `behave`: 装乖（变小）
- `hide`: 钻桌底（缩小 + 下移）

### 3. 按钮组件 (components/button/)

**Props**:
| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| text | String | '按钮' | 按钮文案 |
| disabled | Boolean | false | 是否禁用 |
| color | String | '#FF6B6B' | 按钮颜色 |

### 4. 首页 (pages/index/)

**状态**:
| 状态 | 类型 | 说明 |
|------|------|------|
| dinosaurAction | String | 恐龙当前动作 |
| buttonDisabled | Boolean | 按钮是否禁用 |
| currentCopy | String | 当前文案 |

**方法**:
| 方法 | 说明 |
|------|------|
| _handleDinosaurTap() | 处理恐龙点击 |
| _handleRetryTap() | 处理再来一次点击 |
| _triggerRandomEvent() | 触发随机事件 |
| _playSound() | 播放音效 |

## 日志规范

所有关键操作需记录 traceId：

```javascript
console.log('[Module] 消息', { traceId: 'xxx', ... })
```

### TraceId 命名规范

| 模块 | traceId 前缀 |
|------|-------------|
| App | `app-` |
| Index | `index-` |
| Dinosaur | `dinosaur-` |
| Button | `button-` |
| Random | `random-` |

## 性能要求

- 页面加载时间 < 2s
- 资源文件总大小 < 2MB
- 动画帧率 >= 60fps
- 音效延迟 < 100ms

## 兼容性

- iOS 微信客户端
- Android 微信客户端
- 基础库版本 >= 2.19.0

## 验收标准

- [ ] 小程序加载后显示恐龙形象
- [ ] 点击恐龙触发随机动画（5选1）
- [ ] 每次点击动画不同（需测试多次）
- [ ] 伴随音效播放
- [ ] 底部文案随事件更新
- [ ] 无需登录/注册
- [ ] 无需云函数，纯前端实现

---

> 文档版本: v1.0
> 创建时间: 2026-02-08
