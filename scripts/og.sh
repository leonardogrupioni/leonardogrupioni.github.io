#!/bin/sh
# Renders public/og.png (share image) and public/apple-touch-icon.png with headless Chrome.
# Usage: npm run og   (set CHROME=/path/to/chrome if it is not in the default macOS location)
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html" 2>/dev/null
cat > /tmp/touch-icon.html <<HTML
<html><body style="margin:0;width:180px;height:180px;background:#18181b;display:flex;align-items:center;justify-content:center;font-family:-apple-system,Helvetica,Arial,sans-serif">
<span style="color:#fafafa;font-size:78px;font-weight:600;letter-spacing:-3px">LG</span><span style="width:16px;height:16px;border-radius:50%;background:#10b981;margin:34px 0 0 4px"></span>
</body></html>
HTML
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=180,180 --screenshot="$PWD/public/apple-touch-icon.png" file:///tmp/touch-icon.html 2>/dev/null
rm -f /tmp/touch-icon.html
echo "Wrote public/og.png and public/apple-touch-icon.png"
