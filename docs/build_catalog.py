"""Build docs/catalog.json from data/manifest.csv, ratings and the model files.

Run from the repository root:  python3 docs/build_catalog.py
"""
import json
import os

import pandas as pd

manifest = pd.read_csv("data/manifest.csv", sep=";")
ratings = pd.read_csv("data/preprocessed_human_ratings.csv").dropna(subset=["image_id"])
ratings["id"] = ratings["image_id"].astype(int).map("Sp_{:03d}".format)

variables = ["fear", "disgust", "approach_fear", "approach_avoidance"]
stats = ratings.groupby("id")[variables].agg(["mean", "std", "count"])

items = []
for _, row in manifest.iterrows():
    sid = row["File Name"][:-4]
    item = {
        "id": sid,
        "processing": None if pd.isna(row["Image Processing"]) else row["Image Processing"],
        "quality": row["3D Model Quality"],
        "glb_mb": round(os.path.getsize(f"data/models/tripo/{sid}.glb") / 1e6, 1),
        "ratings": {},
    }
    for v in variables:
        n = int(stats.loc[sid, (v, "count")])
        if n:
            item["ratings"][v] = {
                "mean": round(float(stats.loc[sid, (v, "mean")]), 1),
                "sd": round(float(stats.loc[sid, (v, "std")]), 1),
                "n": n,
            }
    items.append(item)

with open("docs/catalog.json", "w") as f:
    json.dump(items, f, indent=1)
print(len(items), "models written to docs/catalog.json")

# ---- README catalog table (thumbnails + ratings + download links) ----
from PIL import Image

os.makedirs("docs/assets/thumbs", exist_ok=True)
fmt = lambda r: f"{r['mean']} ± {r['sd']}" if r else "–"
rows = ["| Photo | ID | Fear | Disgust | Approach fear | Approach avoid. | Download |",
        "|:--:|:--|--:|--:|--:|--:|:--|"]
for m in items:
    thumb = Image.open(f"docs/img/{m['id']}.jpg").convert("RGB")
    thumb.thumbnail((240, 180))
    thumb.save(f"docs/assets/thumbs/{m['id']}.jpg", quality=80)
    r = m["ratings"]
    rows.append(
        f"| <img src=\"docs/assets/thumbs/{m['id']}.jpg\" width=\"120\" alt=\"{m['id']}\"> | **{m['id']}** "
        f"| {fmt(r.get('fear'))} | {fmt(r.get('disgust'))} | {fmt(r.get('approach_fear'))} "
        f"| {fmt(r.get('approach_avoidance'))} "
        f"| [GLB ({m['glb_mb']} MB)](data/models/tripo/{m['id']}.glb) · [photo](data/source_images/{m['id']}.jpg) |")
table = "\n".join(rows)

readme = open("README.md").read()
start, end = "<!-- CATALOG:START -->", "<!-- CATALOG:END -->"
head, rest = readme.split(start)
tail = rest.split(end)[1]
open("README.md", "w").write(f"{head}{start}\n{table}\n{end}{tail}")
print("README catalog table updated")
