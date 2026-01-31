# WeChat Format - 微信公众号排版编辑器

## 项目概述

WeChat Format 是一个专门为微信公众号文章排版设计的工具，通过 Markdown 编辑实现高质量的微信公众号文章排版。

### 核心功能

- 将 Markdown 格式转换为适合微信公众号的 HTML 格式
- 解决微信编辑器中列表样式被重置的问题
- 自动将外部链接转换为参考文献索引
- 提供多种排版主题和字体选择
- 支持代码高亮、表格、图片等 Markdown 元素
- 支持注音符号（如日语假名、汉语拼音）
- 同时支持本地渲染和 API 渲染两种模式

## 技术栈

### 前端

| 技术/库 | 用途 | 来源 |
|---------|------|------|
| Vue.js | 前端框架，实现响应式界面 | assets/scripts/vue.js |
| Element UI | UI 组件库，提供表单、选择器等组件 | 外部 CDN + assets/scripts/vue-eleui.js |
| CodeMirror | 代码编辑器，提供 Markdown 编辑功能 | codemirror/ |
| marked.js | Markdown 解析库，将 Markdown 转换为 HTML | assets/scripts/marked.min.js |
| axios | HTTP 客户端，用于加载默认内容和 API 调用 | assets/scripts/axios.min.js |
| FuriganaMD | 支持注音符号功能 | assets/scripts/FuriganaMD.js |

### 后端 (API 服务)

| 技术/库 | 用途 | 来源 |
|---------|------|------|
| Node.js | 运行环境 | 系统安装 |
| Express.js | 后端框架，提供 HTTP 服务 | package.json |
| marked | Markdown 解析库 | package.json |
| cors | 跨域支持 | package.json |

## 项目结构

```
wechat-format/
├── api/                  # API 服务目录
│   ├── src/              # 源代码
│   │   ├── renderers/    # 渲染器
│   │   │   └── wx-renderer.js  # 核心渲染逻辑
│   │   ├── themes/       # 主题文件
│   │   │   ├── default.js # 默认主题
│   │   │   └── lupeng.js  # 鲁鹏主题
│   │   └── FuriganaMD.js # 注音符号支持
│   ├── index.js          # API 服务入口
│   ├── package.json       # 项目配置
│   └── test-api.js        # API 测试脚本
├── assets/               # 前端静态资源
│   ├── css/              # 样式文件
│   ├── images/           # 图片资源
│   ├── scripts/          # JavaScript 文件
│   │   ├── renderers/    # 前端渲染器
│   │   ├── themes/       # 前端主题文件
│   │   ├── editor.js     # 主应用逻辑
│   │   └── ...           # 其他脚本
│   └── default-content.md # 默认示例内容
├── codemirror/           # CodeMirror 编辑器
├── favicon.png           # 网站图标
├── index.html            # 前端应用入口
└── README.md             # 项目文档
```

## 安装与启动

### 1. 前端应用

前端应用是纯静态的，无需安装依赖，直接启动静态文件服务器即可。

```bash
# 使用 Ruby 内置服务器
ruby -run -e httpd . -p 8000

# 或使用 Python 内置服务器
python3 -m http.server 8000

# 或使用 Node.js http-server
npx http-server -p 8000
```

然后在浏览器中访问 `http://localhost:8000`。

### 2. API 服务

API 服务需要 Node.js 环境，需要安装依赖并启动。

```bash
# 进入 API 目录
cd api

# 安装依赖
pnpm install
# 或
npm install

# 启动服务
node index.js
```

API 服务默认运行在 `http://localhost:3000`。

## 使用指南

### 基本使用

1. **访问应用**：在浏览器中打开 `http://localhost:8000`
2. **选择渲染模式**：
   - **本地渲染**：无需 API 服务，完全离线使用
   - **API 渲染**：使用后端 API 进行渲染，确保与 API 服务一致
3. **编辑内容**：在左侧编辑 Markdown 内容
4. **实时预览**：在右侧实时查看排版效果
5. **调整样式**：使用顶部的选项调整主题、字体和字号
6. **复制内容**：点击"点此复制"按钮复制排版好的内容
7. **粘贴使用**：将复制的内容粘贴到微信公众号编辑器中

### Markdown 语法支持

#### 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
```

#### 列表

```markdown
- 无序列表项 1
- 无序列表项 2

1. 有序列表项 1
2. 有序列表项 2
```

#### 链接

```markdown
[Google](https://google.com)
[GitHub](https://github.com "GitHub - Where the world builds software")
```

#### 代码

```markdown
```javascript
function hello() {
  console.log("Hello, World!");
}
```
```

#### 表格

```markdown
| 名称 | 描述 |
|------|------|
| WeChat Format | 微信公众号排版工具 |
| API | 应用程序接口 |
```

#### 注音符号

```markdown
世界【せかい】
小夜時雨【さ・よ・しぐれ】
上海【Shàng・hǎi】
```

## 渲染模式说明

### 本地渲染

- **优点**：无需依赖 API 服务，完全离线使用，响应速度快
- **缺点**：与 API 服务可能存在微小差异
- **适用场景**：离线使用、快速编辑、API 服务不可用的情况

### API 渲染

- **优点**：使用后端 API 进行渲染，确保与 API 服务的渲染结果一致
- **缺点**：依赖 API 服务，响应速度略慢
- **适用场景**：需要确保与 API 服务一致的渲染结果、批量处理

### 自动回退机制

当选择 API 渲染模式但 API 服务不可用时，系统会自动回退到本地渲染，确保用户体验不受影响。

## API 文档

### 端点列表

| 端点 | 方法 | 功能 |
|------|------|------|
| `/health` | GET | 健康检查 |
| `/themes` | GET | 获取可用主题列表 |
| `/convert` | POST | 将 Markdown 转换为微信公众号格式 |

### POST /convert

#### 请求格式

```json
{
  "markdown": "# Hello\n\nThis is a test",
  "options": {
    "theme": "default",
    "fonts": "Optima-Regular, Optima, PingFangSC-light, PingFangTC-light, 'PingFang SC', Cambria, Cochin, Georgia, Times, 'Times New Roman', serif",
    "size": "16px"
  }
}
```

#### 响应格式

```json
{
  "success": true,
  "html": "<h2 style=\"text-align:center;...\">Hello</h2>...",
  "options": {
    "theme": "default",
    "fonts": "Optima-Regular, Optima, PingFangSC-light, PingFangTC-light, 'PingFang SC', Cambria, Cochin, Georgia, Times, 'Times New Roman', serif",
    "size": "16px"
  }
}
```

#### 错误响应

```json
{
  "error": "Markdown content is required"
}
```

### GET /health

#### 响应格式

```json
{
  "status": "ok",
  "message": "WeChat Format API is running"
}
```

### GET /themes

#### 响应格式

```json
{
  "success": true,
  "themes": [
    {
      "name": "default",
      "label": "Default"
    },
    {
      "name": "lupeng",
      "label": "Lupeng"
    }
  ]
}
```

## 测试 API

API 服务提供了测试脚本，用于测试 API 功能并保存结果到 HTML 文件。

```bash
# 进入 API 目录
cd api

# 使用默认主题测试
node test-api.js

# 使用 lupeng 主题测试
node test-api.js lupeng output-lupeng.html
```

测试结果会保存为 HTML 文件，方便查看排版效果。

## 自定义主题

要添加自定义主题，需要在以下位置创建主题文件：

1. **前端主题**：`assets/scripts/themes/` 目录
2. **后端主题**：`api/src/themes/` 目录

主题文件格式参考现有的 `default.js` 和 `lupeng.js` 文件。

## 常见问题

### 1. API 渲染失败

**原因**：API 服务未启动或网络连接问题
**解决方案**：
- 确保 API 服务已启动：`cd api && node index.js`
- 检查 API 服务地址是否正确（默认为 http://localhost:3000/convert）
- 系统会自动回退到本地渲染，不影响基本使用

### 2. 列表样式不正确

**原因**：微信编辑器会重置列表样式
**解决方案**：WeChat Format 已自动处理此问题，生成的 HTML 会保持正确的列表样式

### 3. 外部链接不显示

**原因**：微信公众号不支持直接的外部链接
**解决方案**：WeChat Format 会自动将外部链接转换为脚注形式，显示在文章末尾

### 4. 代码块样式问题

**解决方案**：生成的代码块已经包含了适合微信公众号的样式，直接复制粘贴即可

## 部署建议

### 前端部署

- 可以部署到任何静态文件服务器，如 Nginx、Apache、GitHub Pages 等
- 无需特殊配置，直接上传静态文件即可

### API 服务部署

- 可以部署到任何支持 Node.js 的服务器，如 VPS、云函数、容器等
- 建议使用 PM2 等进程管理工具确保服务稳定运行

```bash
# 使用 PM2 启动
npm install -g pm2
pm2 start index.js
```

### Docker 部署

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY api/package.json api/pnpm-lock.yaml* ./
RUN npm install -g pnpm && pnpm install
COPY api/ .
EXPOSE 3000
CMD ["node", "index.js"]
```

## 开发指南

### 前端开发

前端代码位于 `assets/scripts/` 目录，主要文件：
- `editor.js`：主应用逻辑
- `renderers/wx-renderer.js`：核心渲染逻辑
- `themes/`：主题文件

### 后端开发

后端代码位于 `api/` 目录，主要文件：
- `index.js`：API 服务入口
- `src/renderers/wx-renderer.js`：核心渲染逻辑
- `src/themes/`：主题文件

### 测试

- 前端：直接在浏览器中测试
- API：使用 `test-api.js` 脚本测试

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 许可证

MIT License

## 作者

- Lyric - 项目创始人
- 鲁鹏 - 贡献了 lupeng 主题

## 联系方式

- GitHub: https://github.com/lyricat/wechat-format
- 博客: https://lyric.im
