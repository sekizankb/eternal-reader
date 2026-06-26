import os
import json

chapters_dir = "chapters"

files = [
    f for f in os.listdir(chapters_dir)
    if f.lower().endswith((".xhtml", ".html"))
]

def chapter_number(name):
    try:
        if name.lower().startswith("chapter "):
            return int(name.split(" ")[1])
    except:
        pass
    return 999999

files.sort(key=chapter_number)

with open("chapters.json", "w", encoding="utf-8") as f:
    json.dump(files, f, ensure_ascii=False, indent=2)

print(f"{len(files)} bölüm bulundu.")
print("chapters.json oluşturuldu.")