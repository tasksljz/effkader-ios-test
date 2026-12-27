#!/bin/bash
# 把本系统作为全屏 Web App（相当于 Safari「添加到主屏幕」）写进模拟器的 WebClips，再重启模拟器让主屏幕认到它。
# 用法：tests/add-webclip.sh <UDID> <地址> <名字> <图标 png>
set -euo pipefail
udid=$1; url=$2; title=$3; icon=$4
dir="$HOME/Library/Developer/CoreSimulator/Devices/$udid/data/Library/WebClips/$(uuidgen).webclip"
mkdir -p "$dir"
cp "$icon" "$dir/icon.png"
cat > "$dir/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Title</key><string>$title</string>
  <key>URL</key><string>$url</string>
  <key>FullScreen</key><true/>
  <key>IsRemovable</key><true/>
  <key>Precomposed</key><true/>
  <key>IgnoreManifestScope</key><false/>
</dict></plist>
PLIST
xcrun simctl shutdown "$udid"
xcrun simctl boot "$udid"
xcrun simctl bootstatus "$udid" -b >&2
