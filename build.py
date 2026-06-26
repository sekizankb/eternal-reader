import os
import re
import json
from bs4 import BeautifulSoup

INPUT_DIR = "chapters"
OUTPUT_DIR = "web_chapters"

os.makedirs(OUTPUT_DIR, exist_ok=True)

chapters = []

files = [
    f for f in os.listdir(INPUT_DIR)
    if f.lower().endswith((".xhtml", ".html"))
]

def chapter_number(filename):
    m = re.search(r"chapter\s+(\d+)", filename, re.IGNORECASE)
    if m:
        return int(m.group(1))
    return 999999

files.sort(key=chapter_number)

for index, filename in enumerate(files, start=1):

    source = os.path.join(INPUT_DIR, filename)

    with open(source, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "lxml")

    body = soup.body

    if body is None:
        print("Body bulunamadı:", filename)
        continue

    content = body.decode_contents()

    output_name = f"{index:04}.html"

    html = f"""<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<link rel="stylesheet" href="../chapter.css">

<title>{os.path.splitext(filename)[0]}</title>

</head>

<body>

<main>

{content}

</main>

<div style="height:220px"></div>

</body>

</html>
"""

    with open(
        os.path.join(OUTPUT_DIR, output_name),
        "w",
        encoding="utf-8"
    ) as out:
        out.write(html)

    chapters.append({
        "title": os.path.splitext(filename)[0],
        "file": output_name
    })

with open(
    "chapters.json",
    "w",
    encoding="utf-8"
) as out:
    json.dump(
        chapters,
        out,
        ensure_ascii=False,
        indent=4
    )

print("=" * 40)
print(f"Toplam {len(chapters)} bölüm dönüştürüldü.")
print("web_chapters klasörü oluşturuldu.")
print("chapters.json güncellendi.")
print("=" * 40)