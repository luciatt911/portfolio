# Lucia Portfolio

一个可直接部署到 `GitHub Pages` 的免费静态作品集网站。

## 本地预览

```bash
python3 -m http.server 8000
```

打开 `http://localhost:8000` 即可预览。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库。
2. 把当前项目推送到该仓库。
3. 打开仓库 `Settings -> Pages`。
4. 在 `Build and deployment` 中选择：
   - `Source`: `Deploy from a branch`
   - `Branch`: 发布分支，例如 `main`
   - `Folder`: `/ (root)`
5. 保存后等待几分钟，站点会发布到：
   - `https://<github-username>.github.io/<repo-name>/`

## 后续如何修改

### 改内容

- 在 `data.js` 中修改案例文案、顺序、分类和图片路径。
- 新图片放进 `assets/` 或 `retainer/` 后，再把相对路径写进 `data.js`。

### 改页面结构

- `index.html`：改模块结构和文案骨架。
- `styles.css`：改视觉样式和响应式布局。
- `script.js`：改前端交互和案例渲染逻辑。

### 更新线上站点

每次修改后执行：

```bash
git add .
git commit -m "Update portfolio site"
git push origin <publish-branch>
```

推送完成后，GitHub Pages 会自动更新。

## 仓库说明

- 当前项目是纯静态站点，不需要后端和数据库。
- `.nojekyll` 已保留，适合直接部署到 Pages。
- `pptx`、`pdf`、临时文件不应作为公开站点依赖，默认不纳入发布仓库。
