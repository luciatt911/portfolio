# Lucia Portfolio

一个基于 `Red and White Creative Portfolio Presentation-2.pptx` 重组而成的免费静态作品集网站。

## 本地预览

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。

## 免费发布

### GitHub Pages

1. 新建一个 GitHub 仓库并上传当前目录全部文件。
2. 在仓库设置里打开 `Pages`。
3. 选择从当前分支部署，根目录 `/` 作为发布目录。
4. 等待几分钟后即可获得免费的 `github.io` 地址。

### Cloudflare Pages

1. 把当前目录推送到 GitHub。
2. 在 Cloudflare Pages 新建项目并连接仓库。
3. 由于这是纯静态站点，构建命令留空，输出目录填写 `/`。
4. 部署完成后即可获得免费的 `pages.dev` 地址。

## 文件说明

- `index.html`：页面结构。
- `styles.css`：视觉样式与响应式布局。
- `data.js`：从 PPT 整理出来的内容数据。
- `script.js`：分类切换和案例渲染逻辑。
- `assets/ppt-media/`：从原始 PPT 提取的图片资源。
