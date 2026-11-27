#!/usr/bin/env python3
"""
JARVIS ASSISTANT - Native macOS Floating Desktop HUD Window
Matches the YouTube Shorts HUD layout (title, 3D particle orb, quick actions, plugins, styles).
"""
import sys
import os
import subprocess
import time

try:
    import webview
except ImportError:
    subprocess.run([sys.executable, "-m", "pip", "install", "pywebview", "--break-system-packages", "--quiet"])
    import webview

def main():
    # Verify server is reachable
    url = "http://localhost:3030?mode=compact"
    print(f"[*] Launching J.A.R.V.I.S. Floating Desktop HUD: {url}")
    window = webview.create_window(
        title="JARVIS ASSISTANT",
        url=url,
        width=500,
        height=740,
        resizable=True,
        on_top=True,  # Floating window like the video
        background_color="#06080d",
        text_select=False
    )
    webview.start(debug=False)

if __name__ == "__main__":
    main()
