import os
import re

public_dir = r"c:\Users\yusuf\OneDrive\Desktop\Yusuf\public"
src_file = r"c:\Users\yusuf\OneDrive\Desktop\Yusuf\src\config\texturePreloadList.js"

with open(src_file, "r", encoding="utf-8") as f:
    content = f.read()

# Parse lists
core_keywords = ["ENTRANCE_TEXTURES", "CORRIDOR_TEXTURES", "UI_TEXTURES", "IMAGE_ASSETS"]
room_keywords = ["GALLERY_TEXTURES", "CONTACT_TEXTURES", "ABOUT_TEXTURES", "STUDIO_TEXTURES"]

def extract_list(var_name):
    pattern = rf"export const {var_name}\s*=\s*\[(.*?)\];"
    match = re.search(pattern, content, re.DOTALL)
    if not match:
        return []
    return re.findall(r"['\"](/(?:textures|images)/[^'\"]+)['\"]", match.group(1))

core_files = []
for k in core_keywords:
    core_files.extend(extract_list(k))

room_files = []
for k in room_keywords:
    room_files.extend(extract_list(k))

def calc_size(file_list):
    total = 0
    for p in set(file_list):
        local = os.path.join(public_dir, p.lstrip("/").replace("/", os.sep))
        if os.path.exists(local):
            total += os.path.getsize(local)
    return total / (1024 * 1024)

print(f"CORE textures count: {len(set(core_files))}, Total size: {calc_size(core_files):.2f} MB")
print(f"ROOM textures count: {len(set(room_files))}, Total size: {calc_size(room_files):.2f} MB")
