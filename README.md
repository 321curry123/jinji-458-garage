# 🚗车车测试

[GitHub Pages](https://duang28.github.io/jinji-458-garage/)

静态 3D 展厅，内容从 ChatGPT Site V17 独立导出。车型、背景、声音和交互均在 site/ 内。保留页面底部所有素材署名、来源和许可，部分素材仅限非商业用途。第三方模型与录音按各自许可使用。

## 本地预览

在仓库根目录运行 `python3 -m http.server 8080 --directory site`，打开 http://localhost:8080/ 。需要支持 WebGL 2 的浏览器。SF90 对照预览需要联网访问 Sketchfab。

## 更新

在 Settings → Pages 选择 GitHub Actions。将 site/ 内的修改提交并推送到 main，Actions 自动部署。也可在 Actions 中手动运行 Publish garage to GitHub Pages。仅发布 site/ 目录。请使用相对资源路径，避免把任何密钥或私有文件放在公开仓库内。

本仓库与 ChatGPT Site 互相独立。修改原站点不会同步更新此仓库。

RX-7 车模以 models/rx7.glb.gz 保存。Actions 在发布前自动解压并核对 models/rx7.sha256。首次本地预览请在仓库根目录执行 `gzip -dc models/rx7.glb.gz > site/rx7.glb`。

## 驾驶与调校

点「开始驾驶」，选 458 Italia、Huracán 或 RX-7 FD，再打开「车辆调校」。调整最高时速、加速倍率、刹车力度、转向灵敏度、漂移角度和轮胎抓地力，保存后进入赛道。最高时速为上限，实际速度受动力、转弯和阻力影响。漂移挑战保留独立的阻力模型。

- 默认自动挡。启用手动换挡后，按 E 升挡、Q 降挡，或点屏幕的 + / −。每挡有限速，转速过高时不能降挡。
- 启用氮气后按住 Shift 或 N₂O 按钮。氮气自带油门，刹车优先。满罐可用约 3 秒，松开约 9 秒充满，耗尽后冷却 2 秒。
- 按 C 或相机按钮循环切换跟车、远景和第一人称。方向键或 WASD 驾驶，空格手刹，Esc 暂停。
- 每款车独立保存设置，点「恢复默认」再保存可回到原厂。取消或按 Esc 放弃未保存的修改。浏览器禁用存储时仅本页有效。
- 同一车型同一挑战的所有调校配置共用改装纪录。原厂纪录独立保留。

在仓库根目录使用 Node.js 22 运行 `node --test tests/drivetrain.test.mjs` 验证动力、换挡、限速与氮气逻辑。
