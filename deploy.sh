#!/usr/bin/env sh
set -e

# nvm 加载，使用node22
source ~/.nvm/nvm.sh
nvm use 22

# 1.执行打包
pnpm run build

# 进入打包输出目录dist
cd dist

# 处理git推送
git init
git add -A
git commit -m "deploy: update github pages"

# 强制推送到gh‑pages分支，注意替换你的仓库ssh地址
git push -f git@github.com:snowycn324/xpage-for-chrome.git master:gh-pages

cd -