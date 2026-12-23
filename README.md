<p align="center">
  <img src="docs/assets/banner.jpg" alt="Six spider photographs from the catalog, ordered from lower to higher mean fear rating">
</p>

<h1 align="center">3D Spider Stimulus Catalog</h1>

<p align="center">
  114 photograph-based 3D spider models, each with its source photo, a download link and human ratings of fear, disgust and approach.<br>
  For research on arachnophobia and exposure therapy.
</p>

<p align="center">
  <a href="https://univiemops.github.io/phobias_3D/"><b>Browse the interactive catalog</b></a>
</p>

---

## Overview

Each spider in this dataset exists as a source photograph, a 3D model generated from that single photo (Tripo 3D, GLB with 2K textures and no PBR) and a set of ratings collected from human participants. The [research report](./REPORT.md) documents how the 114 models were selected, generated and quality-checked. An interactive version of the catalog, with search, sorting and a 3D viewer in the browser, is available at <https://univiemops.github.io/phobias_3D/>.

### Data source

The 313 source images and the human ratings come from the **SpiDa dataset** ([Karner et al., 2024](https://doi.org/10.3389/fpsyg.2024.1327367); data at <https://osf.io/zw2yg/>). The images were compiled for the SpiDa-MRI study ([Zhang et al., 2025](https://doi.org/10.1038/s41597-025-04569-w)). In SpiDa, 152 spider-fearful participants (after quality filtering) rated spider-related images (800 × 600 px) for fear, disgust and willingness to approach. The images cover a broad range of content, such as cobwebs, cartoon spiders, small and large spiders, spiders eating prey, and spiders in contact with humans. This repository adds 3D models generated from a curated subset of 114 of these photographs. Please also cite these papers when using the images or ratings (see [Citation](#citation)).

## What is in this repository

```text
phobias_3D/
├── data/
│   ├── models/tripo/                      114 3D spider models (.glb)
│   ├── models/handmade/                   one hand-made model (Spider_Anim.glb), not part of the 114
│   ├── source_images/                     114 source photographs (.jpg)
│   ├── manifest.csv                       one row per model: image processing, model quality, notes
│   └── preprocessed_human_ratings.csv     human ratings per participant and image
├── Dissimilarity_and_MDS_arachnophobia/   similarity-judgment and MDS data for 314 spider images
├── 3DViewer/                              local web app to inspect photos, models and ratings
├── docs/                                  the catalog page (GitHub Pages)
├── REPORT.md                              research report
└── README.md
```

Models and photos share their ID (`Sp_004.glb` belongs to `Sp_004.jpg`).

### Data files

**`data/preprocessed_human_ratings.csv`** has one row per participant and image (SpiDa ratings of 152 participants, 74 in group 1 and 78 in group 2). Ratings run from 0 to 100.

| Column | Meaning |
|---|---|
| `participant`, `group` | Participant ID and rating group (1 or 2) |
| `image_id` | Number of the image (`4` is `Sp_004`) |
| `fear`, `disgust` | Rated fear and disgust |
| `approach_fear` | Willingness to approach, asked as "How close could you come ... if you wanted to overcome your *fear*?" (group 1 only) |
| `approach_avoidance` | The same question worded "... if you wanted to overcome your *aversion*?" (group 2 only) |

**`data/manifest.csv`** (semicolon-separated) has the columns `File Name`, `Acceptance Rating`, `Image Processing`, `3D Model Quality` and `Notes`.

## Catalog

Ratings are mean ± standard deviation across participants (0 to 100). Approach ratings come from a subset of participants. The same catalog is available as an [interactive web page](https://univiemops.github.io/phobias_3D/), with search, sorting and an in-browser 3D viewer.

<!-- CATALOG:START -->
| Photo | ID | Fear | Disgust | Approach fear | Approach avoid. | Download |
|:--:|:--|--:|--:|--:|--:|:--|
| <img src="docs/assets/thumbs/Sp_004.jpg" width="120" alt="Sp_004"> | **Sp_004** | 24.6 ± 35.8 | 30.0 ± 40.5 | 24.3 ± 38.4 | 25.9 ± 35.6 | [GLB (29.3 MB)](data/models/tripo/Sp_004.glb) · [photo](data/source_images/Sp_004.jpg) |
| <img src="docs/assets/thumbs/Sp_006.jpg" width="120" alt="Sp_006"> | **Sp_006** | 31.9 ± 41.3 | 32.8 ± 41.7 | 22.3 ± 36.6 | 34.8 ± 41.6 | [GLB (28.7 MB)](data/models/tripo/Sp_006.glb) · [photo](data/source_images/Sp_006.jpg) |
| <img src="docs/assets/thumbs/Sp_009.jpg" width="120" alt="Sp_009"> | **Sp_009** | 28.8 ± 35.0 | 30.4 ± 36.8 | 26.0 ± 35.5 | 19.8 ± 32.3 | [GLB (29.2 MB)](data/models/tripo/Sp_009.glb) · [photo](data/source_images/Sp_009.jpg) |
| <img src="docs/assets/thumbs/Sp_010.jpg" width="120" alt="Sp_010"> | **Sp_010** | 26.7 ± 34.7 | 31.8 ± 37.5 | 29.2 ± 36.2 | 21.4 ± 32.2 | [GLB (29.1 MB)](data/models/tripo/Sp_010.glb) · [photo](data/source_images/Sp_010.jpg) |
| <img src="docs/assets/thumbs/Sp_012.jpg" width="120" alt="Sp_012"> | **Sp_012** | 25.5 ± 36.6 | 27.8 ± 38.1 | 18.9 ± 33.1 | 24.2 ± 34.7 | [GLB (29.2 MB)](data/models/tripo/Sp_012.glb) · [photo](data/source_images/Sp_012.jpg) |
| <img src="docs/assets/thumbs/Sp_013.jpg" width="120" alt="Sp_013"> | **Sp_013** | 19.3 ± 27.9 | 22.6 ± 31.2 | 16.0 ± 28.4 | 16.1 ± 24.9 | [GLB (28.6 MB)](data/models/tripo/Sp_013.glb) · [photo](data/source_images/Sp_013.jpg) |
| <img src="docs/assets/thumbs/Sp_014.jpg" width="120" alt="Sp_014"> | **Sp_014** | 38.0 ± 38.9 | 43.3 ± 42.0 | 34.0 ± 38.0 | 36.7 ± 37.7 | [GLB (30.5 MB)](data/models/tripo/Sp_014.glb) · [photo](data/source_images/Sp_014.jpg) |
| <img src="docs/assets/thumbs/Sp_019.jpg" width="120" alt="Sp_019"> | **Sp_019** | 26.3 ± 31.7 | 30.9 ± 34.2 | 22.4 ± 30.1 | 24.9 ± 32.0 | [GLB (28.1 MB)](data/models/tripo/Sp_019.glb) · [photo](data/source_images/Sp_019.jpg) |
| <img src="docs/assets/thumbs/Sp_021.jpg" width="120" alt="Sp_021"> | **Sp_021** | 20.4 ± 29.8 | 25.3 ± 32.4 | 17.6 ± 27.3 | 15.1 ± 25.4 | [GLB (28.3 MB)](data/models/tripo/Sp_021.glb) · [photo](data/source_images/Sp_021.jpg) |
| <img src="docs/assets/thumbs/Sp_022.jpg" width="120" alt="Sp_022"> | **Sp_022** | 23.4 ± 32.8 | 27.5 ± 34.9 | 30.8 ± 39.8 | 21.7 ± 31.9 | [GLB (27.8 MB)](data/models/tripo/Sp_022.glb) · [photo](data/source_images/Sp_022.jpg) |
| <img src="docs/assets/thumbs/Sp_025.jpg" width="120" alt="Sp_025"> | **Sp_025** | 26.6 ± 38.4 | 31.3 ± 40.1 | 18.7 ± 30.3 | 27.2 ± 38.4 | [GLB (28.9 MB)](data/models/tripo/Sp_025.glb) · [photo](data/source_images/Sp_025.jpg) |
| <img src="docs/assets/thumbs/Sp_027.jpg" width="120" alt="Sp_027"> | **Sp_027** | 58.3 ± 29.5 | 64.6 ± 28.4 | 47.7 ± 35.3 | 43.6 ± 30.6 | [GLB (29.5 MB)](data/models/tripo/Sp_027.glb) · [photo](data/source_images/Sp_027.jpg) |
| <img src="docs/assets/thumbs/Sp_028.jpg" width="120" alt="Sp_028"> | **Sp_028** | 66.3 ± 31.1 | 71.1 ± 29.8 | 61.8 ± 35.1 | 53.6 ± 36.7 | [GLB (29.8 MB)](data/models/tripo/Sp_028.glb) · [photo](data/source_images/Sp_028.jpg) |
| <img src="docs/assets/thumbs/Sp_030.jpg" width="120" alt="Sp_030"> | **Sp_030** | 51.1 ± 36.2 | 57.6 ± 35.1 | 47.9 ± 35.1 | 40.7 ± 34.8 | [GLB (28.2 MB)](data/models/tripo/Sp_030.glb) · [photo](data/source_images/Sp_030.jpg) |
| <img src="docs/assets/thumbs/Sp_031.jpg" width="120" alt="Sp_031"> | **Sp_031** | 66.1 ± 30.9 | 73.6 ± 26.1 | 72.1 ± 37.5 | 55.1 ± 32.7 | [GLB (29.0 MB)](data/models/tripo/Sp_031.glb) · [photo](data/source_images/Sp_031.jpg) |
| <img src="docs/assets/thumbs/Sp_033.jpg" width="120" alt="Sp_033"> | **Sp_033** | 33.4 ± 25.7 | 37.3 ± 26.6 | 30.8 ± 30.4 | 35.5 ± 26.1 | [GLB (28.1 MB)](data/models/tripo/Sp_033.glb) · [photo](data/source_images/Sp_033.jpg) |
| <img src="docs/assets/thumbs/Sp_034.jpg" width="120" alt="Sp_034"> | **Sp_034** | 34.7 ± 30.7 | 37.3 ± 29.7 | 31.7 ± 30.3 | 30.6 ± 33.8 | [GLB (27.3 MB)](data/models/tripo/Sp_034.glb) · [photo](data/source_images/Sp_034.jpg) |
| <img src="docs/assets/thumbs/Sp_035.jpg" width="120" alt="Sp_035"> | **Sp_035** | 39.2 ± 31.6 | 48.1 ± 30.2 | 34.2 ± 30.2 | 38.9 ± 30.7 | [GLB (27.5 MB)](data/models/tripo/Sp_035.glb) · [photo](data/source_images/Sp_035.jpg) |
| <img src="docs/assets/thumbs/Sp_036.jpg" width="120" alt="Sp_036"> | **Sp_036** | 45.0 ± 25.8 | 48.7 ± 26.7 | 29.1 ± 28.5 | 35.9 ± 27.6 | [GLB (28.0 MB)](data/models/tripo/Sp_036.glb) · [photo](data/source_images/Sp_036.jpg) |
| <img src="docs/assets/thumbs/Sp_037.jpg" width="120" alt="Sp_037"> | **Sp_037** | 72.1 ± 25.2 | 76.9 ± 18.9 | 62.5 ± 30.9 | 50.1 ± 29.3 | [GLB (28.3 MB)](data/models/tripo/Sp_037.glb) · [photo](data/source_images/Sp_037.jpg) |
| <img src="docs/assets/thumbs/Sp_038.jpg" width="120" alt="Sp_038"> | **Sp_038** | 40.4 ± 28.0 | 48.9 ± 28.2 | 30.9 ± 29.1 | 42.7 ± 32.2 | [GLB (28.2 MB)](data/models/tripo/Sp_038.glb) · [photo](data/source_images/Sp_038.jpg) |
| <img src="docs/assets/thumbs/Sp_039.jpg" width="120" alt="Sp_039"> | **Sp_039** | 56.4 ± 29.2 | 60.0 ± 30.8 | 37.8 ± 32.7 | 62.6 ± 27.7 | [GLB (29.6 MB)](data/models/tripo/Sp_039.glb) · [photo](data/source_images/Sp_039.jpg) |
| <img src="docs/assets/thumbs/Sp_040.jpg" width="120" alt="Sp_040"> | **Sp_040** | 75.7 ± 25.8 | 75.4 ± 24.9 | 55.0 ± 34.6 | 57.0 ± 37.0 | [GLB (39.7 MB)](data/models/tripo/Sp_040.glb) · [photo](data/source_images/Sp_040.jpg) |
| <img src="docs/assets/thumbs/Sp_041.jpg" width="120" alt="Sp_041"> | **Sp_041** | 54.8 ± 32.0 | 59.2 ± 30.8 | 39.6 ± 36.5 | 43.6 ± 35.5 | [GLB (28.7 MB)](data/models/tripo/Sp_041.glb) · [photo](data/source_images/Sp_041.jpg) |
| <img src="docs/assets/thumbs/Sp_044.jpg" width="120" alt="Sp_044"> | **Sp_044** | 59.5 ± 31.5 | 66.2 ± 28.5 | 48.4 ± 31.9 | 55.4 ± 37.5 | [GLB (28.9 MB)](data/models/tripo/Sp_044.glb) · [photo](data/source_images/Sp_044.jpg) |
| <img src="docs/assets/thumbs/Sp_045.jpg" width="120" alt="Sp_045"> | **Sp_045** | 42.8 ± 25.3 | 55.0 ± 27.6 | 43.6 ± 32.0 | 31.4 ± 21.7 | [GLB (29.5 MB)](data/models/tripo/Sp_045.glb) · [photo](data/source_images/Sp_045.jpg) |
| <img src="docs/assets/thumbs/Sp_046.jpg" width="120" alt="Sp_046"> | **Sp_046** | 40.8 ± 30.3 | 50.3 ± 30.2 | 28.2 ± 25.0 | 37.2 ± 31.1 | [GLB (29.4 MB)](data/models/tripo/Sp_046.glb) · [photo](data/source_images/Sp_046.jpg) |
| <img src="docs/assets/thumbs/Sp_049.jpg" width="120" alt="Sp_049"> | **Sp_049** | 54.7 ± 30.2 | 66.3 ± 27.5 | 44.3 ± 32.0 | 42.6 ± 31.9 | [GLB (30.0 MB)](data/models/tripo/Sp_049.glb) · [photo](data/source_images/Sp_049.jpg) |
| <img src="docs/assets/thumbs/Sp_051.jpg" width="120" alt="Sp_051"> | **Sp_051** | 41.4 ± 27.4 | 45.8 ± 26.5 | 39.5 ± 30.1 | 28.8 ± 22.9 | [GLB (28.9 MB)](data/models/tripo/Sp_051.glb) · [photo](data/source_images/Sp_051.jpg) |
| <img src="docs/assets/thumbs/Sp_053.jpg" width="120" alt="Sp_053"> | **Sp_053** | 54.2 ± 30.7 | 60.8 ± 27.7 | 41.2 ± 34.3 | 34.5 ± 31.2 | [GLB (28.6 MB)](data/models/tripo/Sp_053.glb) · [photo](data/source_images/Sp_053.jpg) |
| <img src="docs/assets/thumbs/Sp_054.jpg" width="120" alt="Sp_054"> | **Sp_054** | 52.8 ± 33.4 | 55.6 ± 31.6 | 49.1 ± 32.6 | 39.9 ± 34.9 | [GLB (28.5 MB)](data/models/tripo/Sp_054.glb) · [photo](data/source_images/Sp_054.jpg) |
| <img src="docs/assets/thumbs/Sp_061.jpg" width="120" alt="Sp_061"> | **Sp_061** | 52.4 ± 30.1 | 61.1 ± 30.4 | 35.1 ± 29.7 | 49.9 ± 36.6 | [GLB (29.4 MB)](data/models/tripo/Sp_061.glb) · [photo](data/source_images/Sp_061.jpg) |
| <img src="docs/assets/thumbs/Sp_062.jpg" width="120" alt="Sp_062"> | **Sp_062** | 61.6 ± 31.3 | 68.7 ± 27.2 | 44.5 ± 34.3 | 63.2 ± 32.0 | [GLB (30.3 MB)](data/models/tripo/Sp_062.glb) · [photo](data/source_images/Sp_062.jpg) |
| <img src="docs/assets/thumbs/Sp_064.jpg" width="120" alt="Sp_064"> | **Sp_064** | 36.7 ± 25.3 | 43.0 ± 26.3 | 32.9 ± 27.7 | 36.4 ± 32.3 | [GLB (29.7 MB)](data/models/tripo/Sp_064.glb) · [photo](data/source_images/Sp_064.jpg) |
| <img src="docs/assets/thumbs/Sp_065.jpg" width="120" alt="Sp_065"> | **Sp_065** | 69.1 ± 27.4 | 79.4 ± 19.8 | 43.5 ± 34.9 | 54.8 ± 35.4 | [GLB (28.0 MB)](data/models/tripo/Sp_065.glb) · [photo](data/source_images/Sp_065.jpg) |
| <img src="docs/assets/thumbs/Sp_066.jpg" width="120" alt="Sp_066"> | **Sp_066** | 60.5 ± 32.0 | 70.1 ± 27.8 | 57.6 ± 34.6 | 55.2 ± 35.3 | [GLB (28.0 MB)](data/models/tripo/Sp_066.glb) · [photo](data/source_images/Sp_066.jpg) |
| <img src="docs/assets/thumbs/Sp_068.jpg" width="120" alt="Sp_068"> | **Sp_068** | 57.8 ± 27.7 | 66.6 ± 27.9 | 50.9 ± 34.0 | 45.5 ± 28.6 | [GLB (27.7 MB)](data/models/tripo/Sp_068.glb) · [photo](data/source_images/Sp_068.jpg) |
| <img src="docs/assets/thumbs/Sp_069.jpg" width="120" alt="Sp_069"> | **Sp_069** | 74.1 ± 22.9 | 79.0 ± 24.7 | 65.7 ± 36.0 | 66.0 ± 34.0 | [GLB (28.3 MB)](data/models/tripo/Sp_069.glb) · [photo](data/source_images/Sp_069.jpg) |
| <img src="docs/assets/thumbs/Sp_073.jpg" width="120" alt="Sp_073"> | **Sp_073** | 63.6 ± 31.0 | 67.2 ± 27.2 | 58.9 ± 37.6 | 50.3 ± 27.1 | [GLB (29.5 MB)](data/models/tripo/Sp_073.glb) · [photo](data/source_images/Sp_073.jpg) |
| <img src="docs/assets/thumbs/Sp_083.jpg" width="120" alt="Sp_083"> | **Sp_083** | 50.0 ± 29.7 | 58.9 ± 29.7 | 46.9 ± 35.2 | 49.9 ± 27.6 | [GLB (29.0 MB)](data/models/tripo/Sp_083.glb) · [photo](data/source_images/Sp_083.jpg) |
| <img src="docs/assets/thumbs/Sp_084.jpg" width="120" alt="Sp_084"> | **Sp_084** | 62.0 ± 32.0 | 64.6 ± 32.6 | 48.7 ± 36.7 | 59.1 ± 32.4 | [GLB (29.5 MB)](data/models/tripo/Sp_084.glb) · [photo](data/source_images/Sp_084.jpg) |
| <img src="docs/assets/thumbs/Sp_086.jpg" width="120" alt="Sp_086"> | **Sp_086** | 53.6 ± 28.7 | 70.8 ± 24.6 | 42.4 ± 29.0 | 58.9 ± 33.0 | [GLB (28.1 MB)](data/models/tripo/Sp_086.glb) · [photo](data/source_images/Sp_086.jpg) |
| <img src="docs/assets/thumbs/Sp_089.jpg" width="120" alt="Sp_089"> | **Sp_089** | 63.1 ± 34.0 | 71.4 ± 30.5 | 50.9 ± 35.7 | 68.5 ± 36.6 | [GLB (29.4 MB)](data/models/tripo/Sp_089.glb) · [photo](data/source_images/Sp_089.jpg) |
| <img src="docs/assets/thumbs/Sp_091.jpg" width="120" alt="Sp_091"> | **Sp_091** | 72.5 ± 28.2 | 75.2 ± 27.4 | 55.0 ± 39.2 | 58.7 ± 33.2 | [GLB (29.7 MB)](data/models/tripo/Sp_091.glb) · [photo](data/source_images/Sp_091.jpg) |
| <img src="docs/assets/thumbs/Sp_092.jpg" width="120" alt="Sp_092"> | **Sp_092** | 42.6 ± 26.9 | 51.4 ± 29.8 | 39.1 ± 32.6 | 35.0 ± 29.7 | [GLB (28.3 MB)](data/models/tripo/Sp_092.glb) · [photo](data/source_images/Sp_092.jpg) |
| <img src="docs/assets/thumbs/Sp_097.jpg" width="120" alt="Sp_097"> | **Sp_097** | 67.6 ± 23.3 | 80.6 ± 20.9 | 52.6 ± 36.8 | 46.6 ± 29.2 | [GLB (30.6 MB)](data/models/tripo/Sp_097.glb) · [photo](data/source_images/Sp_097.jpg) |
| <img src="docs/assets/thumbs/Sp_100.jpg" width="120" alt="Sp_100"> | **Sp_100** | 79.6 ± 24.9 | 88.0 ± 20.5 | 69.5 ± 34.7 | 63.5 ± 35.4 | [GLB (28.3 MB)](data/models/tripo/Sp_100.glb) · [photo](data/source_images/Sp_100.jpg) |
| <img src="docs/assets/thumbs/Sp_103.jpg" width="120" alt="Sp_103"> | **Sp_103** | 39.7 ± 31.4 | 46.8 ± 31.3 | 36.3 ± 31.8 | 25.8 ± 26.4 | [GLB (28.1 MB)](data/models/tripo/Sp_103.glb) · [photo](data/source_images/Sp_103.jpg) |
| <img src="docs/assets/thumbs/Sp_105.jpg" width="120" alt="Sp_105"> | **Sp_105** | 65.0 ± 29.4 | 69.0 ± 29.4 | 42.9 ± 32.2 | 61.3 ± 35.0 | [GLB (29.4 MB)](data/models/tripo/Sp_105.glb) · [photo](data/source_images/Sp_105.jpg) |
| <img src="docs/assets/thumbs/Sp_106.jpg" width="120" alt="Sp_106"> | **Sp_106** | 46.0 ± 33.3 | 53.5 ± 32.5 | 37.9 ± 32.6 | 40.4 ± 35.4 | [GLB (28.9 MB)](data/models/tripo/Sp_106.glb) · [photo](data/source_images/Sp_106.jpg) |
| <img src="docs/assets/thumbs/Sp_107.jpg" width="120" alt="Sp_107"> | **Sp_107** | 65.6 ± 27.2 | 69.8 ± 27.3 | 48.7 ± 30.5 | 54.8 ± 36.3 | [GLB (28.8 MB)](data/models/tripo/Sp_107.glb) · [photo](data/source_images/Sp_107.jpg) |
| <img src="docs/assets/thumbs/Sp_108.jpg" width="120" alt="Sp_108"> | **Sp_108** | 63.9 ± 28.7 | 70.4 ± 27.9 | 53.1 ± 37.0 | 49.5 ± 32.3 | [GLB (28.0 MB)](data/models/tripo/Sp_108.glb) · [photo](data/source_images/Sp_108.jpg) |
| <img src="docs/assets/thumbs/Sp_112.jpg" width="120" alt="Sp_112"> | **Sp_112** | 47.4 ± 31.3 | 57.5 ± 30.4 | 43.9 ± 34.7 | 34.8 ± 29.3 | [GLB (28.0 MB)](data/models/tripo/Sp_112.glb) · [photo](data/source_images/Sp_112.jpg) |
| <img src="docs/assets/thumbs/Sp_116.jpg" width="120" alt="Sp_116"> | **Sp_116** | 70.8 ± 24.2 | 85.3 ± 17.4 | 57.2 ± 38.6 | 62.3 ± 39.3 | [GLB (29.1 MB)](data/models/tripo/Sp_116.glb) · [photo](data/source_images/Sp_116.jpg) |
| <img src="docs/assets/thumbs/Sp_119.jpg" width="120" alt="Sp_119"> | **Sp_119** | 58.8 ± 26.4 | 69.2 ± 27.4 | 50.7 ± 33.0 | 47.3 ± 29.3 | [GLB (27.7 MB)](data/models/tripo/Sp_119.glb) · [photo](data/source_images/Sp_119.jpg) |
| <img src="docs/assets/thumbs/Sp_124.jpg" width="120" alt="Sp_124"> | **Sp_124** | 69.4 ± 27.5 | 73.2 ± 28.4 | 53.3 ± 33.5 | 59.6 ± 35.8 | [GLB (29.3 MB)](data/models/tripo/Sp_124.glb) · [photo](data/source_images/Sp_124.jpg) |
| <img src="docs/assets/thumbs/Sp_128.jpg" width="120" alt="Sp_128"> | **Sp_128** | 71.9 ± 30.5 | 82.9 ± 23.7 | 72.5 ± 33.9 | 60.8 ± 32.0 | [GLB (29.1 MB)](data/models/tripo/Sp_128.glb) · [photo](data/source_images/Sp_128.jpg) |
| <img src="docs/assets/thumbs/Sp_129.jpg" width="120" alt="Sp_129"> | **Sp_129** | 62.2 ± 29.0 | 65.0 ± 25.0 | 46.8 ± 32.6 | 55.9 ± 34.6 | [GLB (28.6 MB)](data/models/tripo/Sp_129.glb) · [photo](data/source_images/Sp_129.jpg) |
| <img src="docs/assets/thumbs/Sp_130.jpg" width="120" alt="Sp_130"> | **Sp_130** | 33.1 ± 24.2 | 39.2 ± 23.7 | 30.7 ± 34.1 | 28.2 ± 28.3 | [GLB (29.3 MB)](data/models/tripo/Sp_130.glb) · [photo](data/source_images/Sp_130.jpg) |
| <img src="docs/assets/thumbs/Sp_132.jpg" width="120" alt="Sp_132"> | **Sp_132** | 65.5 ± 28.1 | 62.3 ± 31.0 | 49.1 ± 37.6 | 40.2 ± 30.0 | [GLB (28.4 MB)](data/models/tripo/Sp_132.glb) · [photo](data/source_images/Sp_132.jpg) |
| <img src="docs/assets/thumbs/Sp_134.jpg" width="120" alt="Sp_134"> | **Sp_134** | 45.5 ± 33.1 | 60.2 ± 27.5 | 34.2 ± 33.0 | 42.3 ± 35.8 | [GLB (28.3 MB)](data/models/tripo/Sp_134.glb) · [photo](data/source_images/Sp_134.jpg) |
| <img src="docs/assets/thumbs/Sp_142.jpg" width="120" alt="Sp_142"> | **Sp_142** | 76.6 ± 27.2 | 81.2 ± 25.0 | 71.6 ± 32.6 | 58.5 ± 34.8 | [GLB (28.7 MB)](data/models/tripo/Sp_142.glb) · [photo](data/source_images/Sp_142.jpg) |
| <img src="docs/assets/thumbs/Sp_148.jpg" width="120" alt="Sp_148"> | **Sp_148** | 66.8 ± 31.2 | 72.1 ± 27.4 | 40.5 ± 33.1 | 48.2 ± 39.2 | [GLB (29.4 MB)](data/models/tripo/Sp_148.glb) · [photo](data/source_images/Sp_148.jpg) |
| <img src="docs/assets/thumbs/Sp_149.jpg" width="120" alt="Sp_149"> | **Sp_149** | 63.7 ± 28.8 | 71.3 ± 28.2 | 55.0 ± 38.1 | 42.2 ± 29.5 | [GLB (28.8 MB)](data/models/tripo/Sp_149.glb) · [photo](data/source_images/Sp_149.jpg) |
| <img src="docs/assets/thumbs/Sp_151.jpg" width="120" alt="Sp_151"> | **Sp_151** | 52.7 ± 38.0 | 61.8 ± 38.0 | 39.9 ± 38.2 | 53.9 ± 34.9 | [GLB (29.3 MB)](data/models/tripo/Sp_151.glb) · [photo](data/source_images/Sp_151.jpg) |
| <img src="docs/assets/thumbs/Sp_153.jpg" width="120" alt="Sp_153"> | **Sp_153** | 49.5 ± 27.8 | 57.8 ± 29.8 | 38.5 ± 29.0 | 41.3 ± 32.2 | [GLB (27.7 MB)](data/models/tripo/Sp_153.glb) · [photo](data/source_images/Sp_153.jpg) |
| <img src="docs/assets/thumbs/Sp_154.jpg" width="120" alt="Sp_154"> | **Sp_154** | 65.3 ± 27.0 | 67.7 ± 27.2 | 42.3 ± 36.3 | 50.0 ± 33.3 | [GLB (27.8 MB)](data/models/tripo/Sp_154.glb) · [photo](data/source_images/Sp_154.jpg) |
| <img src="docs/assets/thumbs/Sp_156.jpg" width="120" alt="Sp_156"> | **Sp_156** | 45.2 ± 32.5 | 52.9 ± 30.8 | 38.8 ± 34.0 | 31.1 ± 30.3 | [GLB (30.1 MB)](data/models/tripo/Sp_156.glb) · [photo](data/source_images/Sp_156.jpg) |
| <img src="docs/assets/thumbs/Sp_159.jpg" width="120" alt="Sp_159"> | **Sp_159** | 79.1 ± 24.4 | 83.3 ± 22.0 | 66.1 ± 36.3 | 65.2 ± 31.5 | [GLB (28.9 MB)](data/models/tripo/Sp_159.glb) · [photo](data/source_images/Sp_159.jpg) |
| <img src="docs/assets/thumbs/Sp_161.jpg" width="120" alt="Sp_161"> | **Sp_161** | 67.2 ± 28.2 | 73.6 ± 30.2 | 66.0 ± 33.6 | 56.8 ± 34.3 | [GLB (27.4 MB)](data/models/tripo/Sp_161.glb) · [photo](data/source_images/Sp_161.jpg) |
| <img src="docs/assets/thumbs/Sp_163.jpg" width="120" alt="Sp_163"> | **Sp_163** | 50.2 ± 32.5 | 59.0 ± 31.2 | 40.8 ± 34.1 | 43.0 ± 35.8 | [GLB (28.8 MB)](data/models/tripo/Sp_163.glb) · [photo](data/source_images/Sp_163.jpg) |
| <img src="docs/assets/thumbs/Sp_169.jpg" width="120" alt="Sp_169"> | **Sp_169** | 67.1 ± 32.6 | 69.8 ± 30.1 | 49.3 ± 39.0 | 40.4 ± 36.8 | [GLB (28.2 MB)](data/models/tripo/Sp_169.glb) · [photo](data/source_images/Sp_169.jpg) |
| <img src="docs/assets/thumbs/Sp_171.jpg" width="120" alt="Sp_171"> | **Sp_171** | 54.9 ± 25.5 | 65.0 ± 23.2 | 46.9 ± 31.5 | 49.3 ± 36.7 | [GLB (29.1 MB)](data/models/tripo/Sp_171.glb) · [photo](data/source_images/Sp_171.jpg) |
| <img src="docs/assets/thumbs/Sp_177.jpg" width="120" alt="Sp_177"> | **Sp_177** | 55.2 ± 32.1 | 63.3 ± 29.2 | 45.6 ± 37.6 | 40.6 ± 28.1 | [GLB (28.4 MB)](data/models/tripo/Sp_177.glb) · [photo](data/source_images/Sp_177.jpg) |
| <img src="docs/assets/thumbs/Sp_180.jpg" width="120" alt="Sp_180"> | **Sp_180** | 69.5 ± 27.9 | 74.1 ± 24.9 | 48.1 ± 33.5 | 60.3 ± 35.0 | [GLB (28.9 MB)](data/models/tripo/Sp_180.glb) · [photo](data/source_images/Sp_180.jpg) |
| <img src="docs/assets/thumbs/Sp_182.jpg" width="120" alt="Sp_182"> | **Sp_182** | 65.0 ± 27.4 | 72.7 ± 29.0 | 45.1 ± 32.1 | 56.3 ± 28.0 | [GLB (27.7 MB)](data/models/tripo/Sp_182.glb) · [photo](data/source_images/Sp_182.jpg) |
| <img src="docs/assets/thumbs/Sp_183.jpg" width="120" alt="Sp_183"> | **Sp_183** | 51.3 ± 32.2 | 58.7 ± 31.9 | 39.3 ± 26.7 | 44.8 ± 31.5 | [GLB (28.6 MB)](data/models/tripo/Sp_183.glb) · [photo](data/source_images/Sp_183.jpg) |
| <img src="docs/assets/thumbs/Sp_185.jpg" width="120" alt="Sp_185"> | **Sp_185** | 61.0 ± 31.9 | 68.2 ± 29.6 | 53.8 ± 36.5 | 47.1 ± 31.5 | [GLB (29.3 MB)](data/models/tripo/Sp_185.glb) · [photo](data/source_images/Sp_185.jpg) |
| <img src="docs/assets/thumbs/Sp_186.jpg" width="120" alt="Sp_186"> | **Sp_186** | 55.0 ± 34.3 | 55.2 ± 31.8 | 41.7 ± 33.0 | 56.6 ± 34.0 | [GLB (29.8 MB)](data/models/tripo/Sp_186.glb) · [photo](data/source_images/Sp_186.jpg) |
| <img src="docs/assets/thumbs/Sp_188.jpg" width="120" alt="Sp_188"> | **Sp_188** | 50.5 ± 27.6 | 65.9 ± 23.8 | 41.3 ± 28.2 | 47.8 ± 29.5 | [GLB (28.6 MB)](data/models/tripo/Sp_188.glb) · [photo](data/source_images/Sp_188.jpg) |
| <img src="docs/assets/thumbs/Sp_196.jpg" width="120" alt="Sp_196"> | **Sp_196** | 45.0 ± 29.5 | 53.4 ± 29.6 | 35.0 ± 32.9 | 44.9 ± 34.8 | [GLB (27.5 MB)](data/models/tripo/Sp_196.glb) · [photo](data/source_images/Sp_196.jpg) |
| <img src="docs/assets/thumbs/Sp_197.jpg" width="120" alt="Sp_197"> | **Sp_197** | 72.2 ± 28.3 | 73.4 ± 31.5 | 58.6 ± 35.1 | 55.8 ± 37.4 | [GLB (28.4 MB)](data/models/tripo/Sp_197.glb) · [photo](data/source_images/Sp_197.jpg) |
| <img src="docs/assets/thumbs/Sp_201.jpg" width="120" alt="Sp_201"> | **Sp_201** | 71.0 ± 32.1 | 68.6 ± 30.5 | 54.1 ± 38.2 | 49.9 ± 33.3 | [GLB (28.3 MB)](data/models/tripo/Sp_201.glb) · [photo](data/source_images/Sp_201.jpg) |
| <img src="docs/assets/thumbs/Sp_204.jpg" width="120" alt="Sp_204"> | **Sp_204** | 18.7 ± 29.7 | 22.6 ± 32.4 | 17.0 ± 31.5 | 9.6 ± 23.6 | [GLB (28.9 MB)](data/models/tripo/Sp_204.glb) · [photo](data/source_images/Sp_204.jpg) |
| <img src="docs/assets/thumbs/Sp_208.jpg" width="120" alt="Sp_208"> | **Sp_208** | 61.5 ± 32.2 | 68.0 ± 29.7 | 57.3 ± 38.9 | 43.6 ± 32.0 | [GLB (27.8 MB)](data/models/tripo/Sp_208.glb) · [photo](data/source_images/Sp_208.jpg) |
| <img src="docs/assets/thumbs/Sp_209.jpg" width="120" alt="Sp_209"> | **Sp_209** | 48.7 ± 28.1 | 54.0 ± 25.4 | 24.4 ± 24.9 | 41.9 ± 30.9 | [GLB (29.3 MB)](data/models/tripo/Sp_209.glb) · [photo](data/source_images/Sp_209.jpg) |
| <img src="docs/assets/thumbs/Sp_210.jpg" width="120" alt="Sp_210"> | **Sp_210** | 57.6 ± 35.0 | 51.1 ± 37.5 | 73.1 ± 39.5 | 68.1 ± 40.0 | [GLB (28.2 MB)](data/models/tripo/Sp_210.glb) · [photo](data/source_images/Sp_210.jpg) |
| <img src="docs/assets/thumbs/Sp_214.jpg" width="120" alt="Sp_214"> | **Sp_214** | 44.3 ± 30.2 | 47.7 ± 29.7 | 44.0 ± 32.1 | 30.2 ± 26.1 | [GLB (28.5 MB)](data/models/tripo/Sp_214.glb) · [photo](data/source_images/Sp_214.jpg) |
| <img src="docs/assets/thumbs/Sp_225.jpg" width="120" alt="Sp_225"> | **Sp_225** | 72.1 ± 29.3 | 76.4 ± 26.6 | 55.6 ± 35.2 | 68.0 ± 35.5 | [GLB (28.4 MB)](data/models/tripo/Sp_225.glb) · [photo](data/source_images/Sp_225.jpg) |
| <img src="docs/assets/thumbs/Sp_227.jpg" width="120" alt="Sp_227"> | **Sp_227** | 46.0 ± 31.8 | 51.5 ± 37.5 | 35.2 ± 33.8 | 35.5 ± 31.9 | [GLB (28.6 MB)](data/models/tripo/Sp_227.glb) · [photo](data/source_images/Sp_227.jpg) |
| <img src="docs/assets/thumbs/Sp_230.jpg" width="120" alt="Sp_230"> | **Sp_230** | 46.0 ± 27.1 | 54.7 ± 29.0 | 34.9 ± 33.2 | 33.7 ± 27.6 | [GLB (28.5 MB)](data/models/tripo/Sp_230.glb) · [photo](data/source_images/Sp_230.jpg) |
| <img src="docs/assets/thumbs/Sp_232.jpg" width="120" alt="Sp_232"> | **Sp_232** | 58.1 ± 29.8 | 60.1 ± 29.8 | 32.5 ± 32.3 | 44.6 ± 32.3 | [GLB (29.3 MB)](data/models/tripo/Sp_232.glb) · [photo](data/source_images/Sp_232.jpg) |
| <img src="docs/assets/thumbs/Sp_234.jpg" width="120" alt="Sp_234"> | **Sp_234** | 71.0 ± 28.3 | 80.3 ± 27.6 | 62.4 ± 35.6 | 50.0 ± 31.2 | [GLB (28.1 MB)](data/models/tripo/Sp_234.glb) · [photo](data/source_images/Sp_234.jpg) |
| <img src="docs/assets/thumbs/Sp_235.jpg" width="120" alt="Sp_235"> | **Sp_235** | 55.8 ± 27.2 | 62.3 ± 27.7 | 34.0 ± 28.0 | 50.5 ± 28.2 | [GLB (28.2 MB)](data/models/tripo/Sp_235.glb) · [photo](data/source_images/Sp_235.jpg) |
| <img src="docs/assets/thumbs/Sp_236.jpg" width="120" alt="Sp_236"> | **Sp_236** | 44.5 ± 31.9 | 53.6 ± 30.0 | 38.3 ± 30.0 | 47.1 ± 31.1 | [GLB (27.9 MB)](data/models/tripo/Sp_236.glb) · [photo](data/source_images/Sp_236.jpg) |
| <img src="docs/assets/thumbs/Sp_244.jpg" width="120" alt="Sp_244"> | **Sp_244** | 46.1 ± 26.5 | 52.4 ± 27.0 | 42.4 ± 30.6 | 39.6 ± 30.2 | [GLB (28.2 MB)](data/models/tripo/Sp_244.glb) · [photo](data/source_images/Sp_244.jpg) |
| <img src="docs/assets/thumbs/Sp_248.jpg" width="120" alt="Sp_248"> | **Sp_248** | 71.6 ± 29.4 | 73.2 ± 30.3 | 53.9 ± 36.9 | 50.7 ± 33.4 | [GLB (29.3 MB)](data/models/tripo/Sp_248.glb) · [photo](data/source_images/Sp_248.jpg) |
| <img src="docs/assets/thumbs/Sp_249.jpg" width="120" alt="Sp_249"> | **Sp_249** | 39.5 ± 31.5 | 42.2 ± 32.0 | 38.9 ± 35.8 | 33.1 ± 32.0 | [GLB (28.7 MB)](data/models/tripo/Sp_249.glb) · [photo](data/source_images/Sp_249.jpg) |
| <img src="docs/assets/thumbs/Sp_251.jpg" width="120" alt="Sp_251"> | **Sp_251** | 38.9 ± 27.4 | 48.1 ± 25.8 | 33.6 ± 28.8 | 27.5 ± 23.3 | [GLB (28.6 MB)](data/models/tripo/Sp_251.glb) · [photo](data/source_images/Sp_251.jpg) |
| <img src="docs/assets/thumbs/Sp_256.jpg" width="120" alt="Sp_256"> | **Sp_256** | 54.3 ± 32.3 | 68.3 ± 27.5 | 42.6 ± 35.8 | 44.0 ± 29.8 | [GLB (29.6 MB)](data/models/tripo/Sp_256.glb) · [photo](data/source_images/Sp_256.jpg) |
| <img src="docs/assets/thumbs/Sp_260.jpg" width="120" alt="Sp_260"> | **Sp_260** | 68.7 ± 29.2 | 79.9 ± 21.6 | 58.8 ± 33.6 | 62.6 ± 37.2 | [GLB (28.7 MB)](data/models/tripo/Sp_260.glb) · [photo](data/source_images/Sp_260.jpg) |
| <img src="docs/assets/thumbs/Sp_261.jpg" width="120" alt="Sp_261"> | **Sp_261** | 60.2 ± 30.9 | 61.9 ± 30.6 | 47.6 ± 36.8 | 43.7 ± 34.4 | [GLB (29.5 MB)](data/models/tripo/Sp_261.glb) · [photo](data/source_images/Sp_261.jpg) |
| <img src="docs/assets/thumbs/Sp_263.jpg" width="120" alt="Sp_263"> | **Sp_263** | 57.7 ± 27.1 | 71.5 ± 22.0 | 44.4 ± 24.6 | 51.5 ± 30.1 | [GLB (27.8 MB)](data/models/tripo/Sp_263.glb) · [photo](data/source_images/Sp_263.jpg) |
| <img src="docs/assets/thumbs/Sp_264.jpg" width="120" alt="Sp_264"> | **Sp_264** | 60.8 ± 29.3 | 76.5 ± 27.0 | 38.2 ± 34.0 | 48.3 ± 28.5 | [GLB (28.8 MB)](data/models/tripo/Sp_264.glb) · [photo](data/source_images/Sp_264.jpg) |
| <img src="docs/assets/thumbs/Sp_286.jpg" width="120" alt="Sp_286"> | **Sp_286** | 67.3 ± 31.4 | 75.7 ± 28.3 | 63.4 ± 37.0 | 56.3 ± 36.4 | [GLB (30.1 MB)](data/models/tripo/Sp_286.glb) · [photo](data/source_images/Sp_286.jpg) |
| <img src="docs/assets/thumbs/Sp_287.jpg" width="120" alt="Sp_287"> | **Sp_287** | 66.5 ± 28.5 | 74.5 ± 24.3 | 54.9 ± 35.0 | 54.4 ± 33.4 | [GLB (29.4 MB)](data/models/tripo/Sp_287.glb) · [photo](data/source_images/Sp_287.jpg) |
| <img src="docs/assets/thumbs/Sp_289.jpg" width="120" alt="Sp_289"> | **Sp_289** | 56.3 ± 32.0 | 73.5 ± 25.9 | 48.9 ± 36.2 | 47.7 ± 32.4 | [GLB (28.5 MB)](data/models/tripo/Sp_289.glb) · [photo](data/source_images/Sp_289.jpg) |
| <img src="docs/assets/thumbs/Sp_293.jpg" width="120" alt="Sp_293"> | **Sp_293** | 72.9 ± 28.7 | 77.9 ± 26.2 | 60.4 ± 35.9 | 70.1 ± 31.3 | [GLB (30.0 MB)](data/models/tripo/Sp_293.glb) · [photo](data/source_images/Sp_293.jpg) |
| <img src="docs/assets/thumbs/Sp_294.jpg" width="120" alt="Sp_294"> | **Sp_294** | 74.2 ± 28.6 | 79.3 ± 27.3 | 56.0 ± 34.9 | 58.2 ± 31.5 | [GLB (30.5 MB)](data/models/tripo/Sp_294.glb) · [photo](data/source_images/Sp_294.jpg) |
| <img src="docs/assets/thumbs/Sp_295.jpg" width="120" alt="Sp_295"> | **Sp_295** | 70.5 ± 28.3 | 74.5 ± 25.5 | 50.2 ± 34.4 | 62.5 ± 34.4 | [GLB (29.3 MB)](data/models/tripo/Sp_295.glb) · [photo](data/source_images/Sp_295.jpg) |
| <img src="docs/assets/thumbs/Sp_296.jpg" width="120" alt="Sp_296"> | **Sp_296** | 69.3 ± 28.7 | 71.9 ± 28.3 | 58.5 ± 28.7 | 67.1 ± 32.9 | [GLB (29.8 MB)](data/models/tripo/Sp_296.glb) · [photo](data/source_images/Sp_296.jpg) |
| <img src="docs/assets/thumbs/Sp_298.jpg" width="120" alt="Sp_298"> | **Sp_298** | 8.9 ± 20.6 | 8.5 ± 18.3 | 12.9 ± 26.5 | 6.8 ± 22.6 | [GLB (27.6 MB)](data/models/tripo/Sp_298.glb) · [photo](data/source_images/Sp_298.jpg) |
| <img src="docs/assets/thumbs/Sp_301.jpg" width="120" alt="Sp_301"> | **Sp_301** | 70.2 ± 23.8 | 72.1 ± 24.2 | 55.9 ± 32.7 | 40.7 ± 32.2 | [GLB (27.9 MB)](data/models/tripo/Sp_301.glb) · [photo](data/source_images/Sp_301.jpg) |
| <img src="docs/assets/thumbs/Sp_306.jpg" width="120" alt="Sp_306"> | **Sp_306** | 18.8 ± 29.0 | 16.9 ± 27.6 | 19.1 ± 34.6 | 7.5 ± 13.6 | [GLB (40.5 MB)](data/models/tripo/Sp_306.glb) · [photo](data/source_images/Sp_306.jpg) |
<!-- CATALOG:END -->

## Catalog page

The catalog in [`docs/`](./docs/) is a static page with a card for every model: photo, mean ± SD of the four ratings, an interactive 3D view and download links for the GLB and the photo. It can be searched and sorted by ID or by any rating.

It is published with GitHub Pages from the `docs/` folder at <https://univiemops.github.io/phobias_3D/>. To preview it locally, run the following and open <http://localhost:8000/docs/>:

```bash
cd phobias_3D            # the folder you cloned this repository into
python3 -m http.server 8000
```

After changing `data/manifest.csv` or the ratings, rebuild the page's data with `python3 docs/build_catalog.py` (needs `pandas` and `Pillow`).

## Local 3D Viewer

The local [3D Viewer](./3DViewer/) uses this repository as its default dataset.

**Prerequisites:** [Node.js](https://nodejs.org/) (including `npm`) and a modern browser with WebGL support.

```bash
cd 3DViewer
npm install
npm run dev
```

Open the local URL printed in the terminal (by default `http://localhost:5173`).

The viewer offers **Default** (side-by-side photo and 3D comparison) and **Gallery** (thumbnail explorer grid with `Photo`, `3D Model` and `Photo + 3D` display modes and adjustable tile sizes) views, collapsible left **Specimens** and right **CSV metadata** sidebars, a **Human ratings** panel below the CSV metadata showing mean (`M`) and standard deviation (`SD`) for `fear`, `disgust`, `approach_fear` and `approach_avoidance`, sorting by the mean of each rating variable, multi-version switching, keyboard shortcuts, and filters for image processing and notes. Edits to the CSV are stored in the browser and can be exported as a separate file.

## Citation

If you use the images or ratings, please cite the SpiDa dataset and the study the images come from:

> Karner A, Zhang M, Lor CS, Steyrl D, Götzendorfer SJ, Weidt S, Melinscak F, Scharnowski F (2024). The “SpiDa” dataset: self-report questionnaires and ratings of spider images from spider-fearful individuals. *Frontiers in Psychology* 15:1327367. https://doi.org/10.3389/fpsyg.2024.1327367
>
> Zhang M, Karner A, Kostorz K, Shea S, Steyrl D, Melinscak F, Sladky R, Lor CS, Scharnowski F (2025). SpiDa-MRI: behavioral and (f)MRI data of adults with fear of spiders. *Scientific Data* 12:284. https://doi.org/10.1038/s41597-025-04569-w

## Authors

University of Vienna, Department of Cognition, Emotion and Methods in Psychology (<https://github.com/univiemops>), and University of Applied Sciences St. Pölten.
