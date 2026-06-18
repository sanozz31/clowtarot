#!/usr/bin/env bash
# 把根目录的静态前端资源同步到 www/(Capacitor 的 webDir)。
# 每次改完 index.html / styles.css / app.js / config.js / assets 后执行,再 npx cap sync。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

rm -rf www
mkdir -p www
cp index.html styles.css app.js config.js www/
cp -R assets www/assets

echo "✓ 已同步静态资源到 www/ ($(du -sh www | cut -f1))"
