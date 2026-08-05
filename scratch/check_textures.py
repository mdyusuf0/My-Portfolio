import os
import re

public_dir = r"c:\Users\yusuf\OneDrive\Desktop\Yusuf\public"
src_file = r"c:\Users\yusuf\OneDrive\Desktop\Yusuf\src\config\texturePreloadList.js"

with open(src_file, "r", encoding="utf-8") as f:
    content = f.read()

paths = re.findall(r"['\"](/(?:textures|images)/[^'\"]+)['\"]", content)
unique_paths = set(paths)

missing = []
for p in unique_paths:
    local = os.path.join(public_dir, p.lstrip("/").replace("/", os.sep))
    if not os.path.exists(local):
        missing.append(p)

print(f"Total checked: {len(unique_paths)}")
print(f"Missing count: {len(missing)}")
for m in sorted(missing):
    print("  MISSING:", m)
