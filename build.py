import os
import json

chapters_dir = "chapters"

files = []

for f in os.listdir(chapters_dir):
    if f.lower().endswith((".xhtml", ".html")):
        files.append(f)

def chapter_number(name):
    try:
        if name.lower().startswith("chapter "):
            return int(name.split(" ")[1])
    except:
        pass
    return 999999

files.sort(key=chapter_number)

output = []

for f in files:
    output.append({
        "title": os.path.splitext(f)[0],
        "file": f
    })

with open("chapters.json","w",encoding="utf-8") as fp:
    json.dump(output,fp,ensure_ascii=False,indent=4)

print(f"{len(output)} bölüm oluşturuldu.")