# 年会抽奖 · GitHub Pages

基于 [LOG1997/log-lottery](https://github.com/LOG1997/log-lottery)（MIT）。默认点击「开始抽奖」后显示 5 秒倒数，倒数结束揭晓一位。每位都需点击「开始抽奖」，三等奖左三位、右三位，二等奖左边三位。全部揭晓后点击「确认中奖」保存。界面配置中的「定时停止」可修改秒数，填 0 可恢复手动开奖。

## 用源码发布

1. 在 GitHub 新建公开仓库，仓库名可自定。将本项目解压后的内容放在仓库根目录并提交到 `main`，保留隐藏目录 `.github`。用 Git 推送可以保留工作流文件。
2. 在仓库的 **Settings → Pages → Build and deployment** 中将 **Source** 选为 **GitHub Actions**。
3. 在 **Actions** 打开 **Deploy lottery to GitHub Pages**，点击 **Run workflow**，选择 `main`。完成后从 **Settings → Pages** 打开站点。以后推送 `main` 会自动更新。

## 用已构建的网站发布

1. 把网页包解压后的全部内容放进公开仓库 `main` 分支根目录，确认根目录包含 `index.html` 和 `.nojekyll`。如使用 GitHub 网页上传，注意显示隐藏文件。
2. 在 **Settings → Pages** 选择 **Deploy from a branch**，选 `main` 和 `/(root)`，然后保存。
3. 部署完成后，网址通常是 `https://你的用户名.github.io/仓库名/`。

各设备可以打开同一个网址。参会名单、奖项与中奖记录保存在各自的浏览器里，因此现场使用导入过名单的那台电脑完成全部轮次，最后导出 Excel。仓库只需放程序文件。
