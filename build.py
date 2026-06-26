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
    match = re.search(r"chapter\s+(\d+)", filename, re.IGNORECASE)
    if match:
        return int(match.group(1))
    return 999999


files.sort(key=chapter_number)


def clean_text(body):

    soup = BeautifulSoup(str(body), "lxml")

    for tag in soup(["script", "style"]):
        tag.decompose()

    text = soup.get_text(" ", strip=True)

    text = re.sub(r"\s+", " ", text)

    return text


def count_words(text):

    return len(re.findall(r"\b[\w'-]+\b", text))


def reading_minutes(words):

    return max(1, round(words / 200))


for index, filename in enumerate(files, start=1):

    source = os.path.join(INPUT_DIR, filename)

    with open(source, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "lxml")

    body = soup.body

    if body is None:
        print(f"Body bulunamadı: {filename}")
        continue

    text = clean_text(body)

    words = count_words(text)

    minutes = reading_minutes(words)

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

        "file": output_name,

        "words": words,

        "minutes": minutes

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
print(f"Toplam {len(chapters)} bölüm işlendi.")
print("web_chapters güncellendi.")
print("chapters.json güncellendi.")
print("=" * 40)