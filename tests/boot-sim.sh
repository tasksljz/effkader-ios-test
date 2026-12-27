#!/bin/bash
# 选最新 iOS 运行时里的一台 iPhone 或 iPad（参数 iPhone|iPad；第二个参数可限定大版本，例如 26），启动并等到开机完成，输出 UDID。
set -euo pipefail
kind=${1:-iPhone}
major=${2:-}
udid=$(xcrun simctl list devices available -j | python3 -c "
import json,sys,re
d=json.load(sys.stdin)['devices']
rts=sorted([k for k in d if 'iOS' in k and ('$major'=='' or re.search(r'iOS-$major-',k))], key=lambda k:[int(x) for x in re.findall(r'\d+',k)])
for rt in reversed(rts):
    devs=[x for x in d[rt] if x['name'].startswith('$kind')]
    if devs:
        print(devs[-1]['udid']); break
")
[ -n "$udid" ] || { echo "没有 iOS $major 的 $kind 模拟器" >&2; xcrun simctl list runtimes >&2; exit 1; }
xcrun simctl boot "$udid" 2>/dev/null || true
xcrun simctl bootstatus "$udid" -b >&2
echo "$udid"
