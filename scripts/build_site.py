#!/usr/bin/env python3
from pathlib import Path
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
output = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "_site"

subprocess.run([sys.executable, str(root / "scripts" / "build_manifest.py")], check=True)
if output.exists():
    shutil.rmtree(output)
output.mkdir(parents=True)

for name in ["index.html", "styles.css", "config.js", "app.js",
             "manifest.json", "service-worker.js", "images.json"]:
    shutil.copy2(root / name, output / name)

for name in ["images", "music", "icons"]:
    source = root / name
    if source.exists():
        shutil.copytree(source, output / name, dirs_exist_ok=True)

print("Built site at", output)
