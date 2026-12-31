#!/usr/bin/env python3
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
IMAGE_DIR = ROOT / "images"
pattern = re.compile(r"^(\d+)\.(jpg|jpeg)$", re.IGNORECASE)
items = []

if IMAGE_DIR.exists():
    for path in IMAGE_DIR.iterdir():
        if not path.is_file():
            continue
        match = pattern.match(path.name)
        if match:
            items.append({
                "number": int(match.group(1)),
                "filename": path.name,
                "path": "images/" + path.name
            })

items.sort(key=lambda item: (item["number"], item["filename"].lower()))
(ROOT / "images.json").write_text(
    json.dumps(items, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)
print("Generated images.json with", len(items), "photographs.")
