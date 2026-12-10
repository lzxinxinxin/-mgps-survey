# MGPS 综述网站发布与更新

- [GitHub 仓库](https://github.com/lzxinxinxin/-mgps-survey)
- [GitHub Pages 主页](https://lzxinxinxin.github.io/-mgps-survey/)

现有仓库已启用 GitHub Pages。后续使用同一个 `-mgps-survey` 仓库，仓库名以连字符开头。

## 1. 解压并预览

在 Windows 中右键网站压缩包，选择 **全部解压缩**。找到 `index.html`，双击打开。检查首页的作者、摘要、论文 PDF 和 GitHub 按钮，再点开总览图和文献检索。`assets/manuscript.pdf` 是本次编译的论文，请在公开仓库提交前确认使用可公开版本。

## 2. 上传到现有仓库

1. 用有写入权限的 GitHub 账号登录，进入上述仓库的 **Code** 页面，选择 `main` 分支。
2. 点击 **Add file → Upload files**。在本地打开 `index.html` 所在目录，选中这一层的文件及 `assets/` 和 `data/` 两个文件夹，拖入上传区域。
3. 确认 `index.html`、`README.md` 和 `.nojekyll` 直接位于仓库根目录，且路径仍是 `assets/manuscript.pdf`、`data/references.json` 这种形式。同路径文件会随新提交更新。
4. 提交说明可写 `Sync website with the December 10 manuscript`。选择直接提交到 `main`，然后点 **Commit changes**。

## 3. 检查部署结果

1. 在 **Actions** 中查看最新的 Pages 部署。部署成功后，打开 **Settings → Pages → Visit site**，或直接打开上面的主页。
2. 按 `Ctrl + F5` 刷新，检查 **GitHub** 按钮是否回到当前仓库，**Paper PDF** 是否是当前稿件。搜索 `[247]` 检查文献目录是否加载。
3. 如果 Pages 设置需要恢复，在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，分支为 `main`，目录为 `/(root)`，再保存。
4. 可在仓库 **About** 的编辑面板把主页 URL 填到 **Website**，让读者从仓库侧栏也能打开项目网页。

## 4. 后续修改的文件

| 改动 | 需要更新的文件 |
| --- | --- |
| 作者姓名、顺序或单位 | `index.html` 的作者栏和 Citation、`README.md` 的作者与 BibTeX。论文也改了署名时同步替换 `assets/manuscript.pdf`。 |
| 摘要和论文 PDF | `index.html`、`README.md`、`assets/manuscript.pdf`。如果正文图或参考文献也有变动，同时同步对应资源。 |
| 图和图注 | `assets/figure-1.webp` 至 `assets/figure-4.webp`、`index.html` 中的图注和尺寸。 |
| 文献库 | 同步 `data/references.bib`、`data/references.json`、`data/catalog.js`、`REFERENCES.md` 和 `README.md` 的分类文献表。 |
| GitHub 或论文链接 | `config.js` 里的 `githubUrl` 和 `paperUrl`。 |

[GitHub 官方上传指南](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages 发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
