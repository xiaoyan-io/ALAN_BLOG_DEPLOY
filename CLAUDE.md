# ALAN BLOG — Cloudflare Workers AI Integration

> **⚠️ 重要**：未经本地验证前不宣称完成。所有 Worker 相关代码均使用 `https://cfimage.diynets.xyz` 作为默认兜底端点，生产环境请替换为您自己的 Workers AI endpoint。

## 仓库目录

```
D:\AI_WORKSPACE\ALAN_BLOG\dev_v2/
├── assets/
│   └── prompts.mjs          # 提示词模板库（含 PROMPT_TEMPLATES、ENGINEERING_EXTRA_TEMPLATES、ALL_TEMPLATES）
├── index.html               # 主页 —— 包含创作入口卡片与 AI 生成快捷入口
├── workbench.html           # 提示词工作台 ── 含模板下拉、中英文切换、复制/AI 生成/结果预览
├── review.html              # 视觉质量审核工作台
├── CLAUDE.md                # 本文件
└── ...                      # 其他资源文件
```

## 模板数据

- `PROMPT_TEMPLATES`：6 大专业创作入口（精准改图、空间效果图、商品摄影、人物修图、AI 视频创作、视觉质量审核）
- `ENGINEERING_EXTRA_TEMPLATES`：WIN_CROWN 厂房立面视觉方案 + BOSS 电气工程现场与方案可视化
- `ALL_TEMPLATES`：三数组合并，工作台脚本会自动使用

## Worker 接口契约（前端 → Cloudflare Workers AI）

| 项目 | 说明 |
|------|------|
| **Endpoint** | `https://cfimage.diynets.xyz`（默认兜底）<br>生产请替换为 `https://<your-worker>.<your-domain>.workers.dev` |
| **请求方法** | `POST` |
| **Content-Type** | `application/json` |
| **请求体** | `{ prompt, templateId, lang }` |
| - `prompt` | 当前选中的模板提示词（双语，从 `#promptOutput` 读取）<br>- `templateId` | 当前模板的 `id`（从 `#templateSelect` 读取）<br>- `lang` | `"zh"` 或 `"en"` |
| **响应兼容结构** | 任意以下结构任一出现均视为成功：<br>`result.imageUrl` — 完整图片 URL<br>`result.url` — 备用 URL 字段<br>`result.image` — data: URL 或纯 base64 字符串 |
| **二进制流兜底** | 若返回 `image/png` / `image/jpeg` 等二进制，前端使用 `URL.createObjectURL(await response.blob())` 渲染 |
| **错误处理** | 非 2xx 状态码 → 读取文本提示<br>JSON 解析失败 → 显示原始文本<br>网络错误 → 显示 "生成失败，请检查网络或端点配置" |
| **输出位置** | **⚠️ 不要覆写 `#promptOutput`**<br>单独在工作台新增 `#genResult` 区域（见 workbench.html）<br>预览区包含：`<img>`、加载态、错误提示、<br>「下载图片」/「发送到审核台」按钮 |

## 本地验证方法

1. **启动本地服务**：`python -m http.server 8080` (在 `dev_v2/` 目录下)
2. **打开页面**：`http://localhost:8080/workbench.html`
3. **测试流程**：
   - 从模板下拉选任意模板（如 `win-crown-facade`）
   - 切换中英文（`#btnZh` / `#btnEn`）
   - 点击「复制当前提示词」
   - 点击「AI 生成」
   - 查看结果预览区（ `#genResult` ）
   - 检查控制台是否有报错
4. **端点替换**：将 `https://cfimage.diynets.xyz` 替换为您自己的 Workers AI 生产 endpoint URL，保持相同的 JSON 请求格式。

## 协作规范

- **不得在 `<a>` 内部嵌套 `<button>` 或 `<a>`**（避免 HTML 无效与误触发跳转）
- **`index.html`**：保持 `./workbench.html`、`./review.html` 相对路径不变
- **`workbench.html`**：`#promptOutput` 与 `#genResult` 为独立区域，互不覆写
- **新增代码**：在 `git commit` 前务必 `git diff` 检查所有改动，确保无未预期的文件修改
- ** Worker 端点**：生产环境请使用自己域名下的 Workers AI，勿将未确认的私有路径写死在核心前端逻辑里
- **本次集成**：基于 `https://cfimage.diynets.xyz` 为兜底兼容端点，实际部署前请按本文档“本地验证方法”完成端点替换与功能实测

## 最近变更

| 文件 | 变更摘要 |
|------|----------|
| `workbench.html` | 新增 `#btnGenerateAI` 按钮 + `#genResult` 结果预览区<br>AI 生成请求逻辑（POST JSON、多结构兼容、下载/审核按钮） |
| `index.html` | 新增 `.creative-ai-entry` 区域（AI 生成快捷入口卡片）<br>遵守“内部无嵌套<a>”边界要求 |
| `CLAUDE.md` | 新增本文档，记录仓目录、模板数据、Worker 契约、验证方法、协作规范 |
