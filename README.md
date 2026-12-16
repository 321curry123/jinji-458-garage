# 金鸡湖 · 车车

[GitHub Pages](https://duang28.github.io/jinji-458-garage/)

静态 3D 展厅，内容从 ChatGPT Site V17 独立导出。车型、背景、声音和交互均在 site/ 内。保留页面底部所有素材署名、来源和许可，部分素材仅限非商业用途。第三方模型与录音按各自许可使用。

## 本地预览

在仓库根目录运行 `python3 -m http.server 8080 --directory site`，打开 http://localhost:8080/ 。需要支持 WebGL 2 的浏览器。SF90 对照预览需要联网访问 Sketchfab。

## 更新

在 Settings → Pages 选择 GitHub Actions。将 site/ 内的修改提交并推送到 main，Actions 自动部署。也可在 Actions 中手动运行 Publish garage to GitHub Pages。仅发布 site/ 目录。请使用相对资源路径，避免把任何密钥或私有文件放在公开仓库内。

本仓库与 ChatGPT Site 互相独立。修改原站点不会同步更新此仓库。

RX-7 车模以 models/rx7.glb.gz 保存。Actions 在发布前自动解压并核对 models/rx7.sha256。首次本地预览请在仓库根目录执行 `gzip -dc models/rx7.glb.gz > site/rx7.glb`。
