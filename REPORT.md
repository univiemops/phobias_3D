# Research Report: 3D Model Generation from Spider Photographs

## 1. Background and objective
The goal of this work package was to create three-dimensional spider models (`.glb`) based on a dataset of **313 two-dimensional source images** (`Sp_001.jpg` to `Sp_315.jpg`, where `Sp_002` and `Sp_312` are not assigned in the source dataset). Besides model generation, the documentation covers the systematic assessment of image quality, the handling of AI-based image preprocessing, and the final quality control of the generated 3D models.

The source images and the human ratings stem from the SpiDa dataset (Karner et al., 2024, https://doi.org/10.3389/fpsyg.2024.1327367); the images were compiled for the SpiDa-MRI study (Zhang et al., 2025, https://doi.org/10.1038/s41597-025-04569-w).

## 2. Pre-selection and categorisation of the source images
Before 3D generation, all 313 source images were reviewed and assigned to three categories according to their suitability for single-image-to-3D reconstruction (documented in `data/manifest.csv` under `Acceptance Rating`; the repository contains only the 114 source images and models of the final dataset):

| Category (`Acceptance Rating`) | Count | Share | Criteria & description |
| :--- | ---: | ---: | :--- |
| **Suitable** | 81 | 25.9 % | Spider fully visible, clear anatomy and leg posture, good contrast to the background, favourable perspective. |
| **Conditionally Suitable** | 170 | 54.3 % | Limited sharpness, unfavourable camera angle, partly hidden limbs or a busy background; 3D generation is possible, but subsequent checking for artefacts is required. |
| **Unsuitable** | 62 | 19.8 % | **Rejected in advance:** no spider recognisable, subject extremely small or heavily blurred, several overlapping animals/objects, or artificial illustrations/clip art (e.g. `Sp_003.jpg`). |
| **Total** | **313** | **100.0 %** | All original images of the source dataset. |

## 3. 3D model generation, cleaning and handling of AI image optimisation
**Tripo 3D** was primarily used for the 3D reconstruction. From the original 313 images, 221 GLB models were first generated in Tripo (as well as 3 comparison models in Pixel3d). For publication and the final dataset, only those models were subsequently kept that:
1. have an `Acceptance Rating` of **Suitable** or **Conditionally Suitable** and a `3D Model Quality` of at least **Good** (**193 models**), and
2. passed the subsequent manual final inspection (exclusion of 79 further models from this selection as well as 1 model that had been rejected earlier, in total 80 manually flagged IDs with visual or anatomical weaknesses).

The final, cleaned dataset therefore contains **114 high-quality 3D models** (`.glb` under `data/models/tripo/`) including the associated **114 source photos** (`data/source_images/`):

| Final selection (`Acceptance Rating` + `Good`) | Count | Share |
| :--- | ---: | ---: |
| **Suitable** | 70 | 61.4 % |
| **Conditionally Suitable** | 44 | 38.6 % |
| **Total (final dataset)** | **114** | **100.0 %** |

In addition, human ratings are available for all 114 final models in `data/preprocessed_human_ratings.csv`.

- **Export settings:** All models in Tripo were exported uniformly as **GLB files (`.glb`)** with **2K texture resolution** and **without PBR textures**, to ensure an unaltered display.
- **AI-based image optimisation in Tripo:**  
  For source images with lower resolution or a difficult perspective, Tripo applies an AI-based image optimisation tool by default before the 3D mesh is generated. While this leads to clearly cleaner geometry for many images of the category *Conditionally Suitable*, **AI hallucinations** occur in some cases, which noticeably change the appearance, pattern or body shape of the original spider.
- **Procedure in case of deviations:**
  1. **Keep the optimisation (`Optimized`):** If the optimised model matches the depicted spider anatomically and visually.
  2. **Optimisation switched off (`Optimization Off`) / second version (`_v2`):** If the image optimisation causes clear deviations or hallucinations compared to the original photo, the model is regenerated without image optimisation and saved with the suffix `_v2` (e.g. `Sp_010_v2.glb`, `Sp_023_v2.glb`, `Sp_036_v2.glb`, `Sp_259_v2.glb`). These second versions are not part of the final dataset.
  3. **Rejection (`Sorted Out` / `Poor / Failed`):** If neither the optimised nor the unoptimised variant yields a usable 3D model that corresponds to the source image (e.g. because human hands, flowers/apples or spider webs were fused with the body), the model is marked or rejected accordingly.

## 4. Documentation and quality control (`data/manifest.csv` & 3D Viewer)
To document the processing of every single image and model in a traceable way, the central manifest `data/manifest.csv` was created (in this repository it lists the 114 models of the final dataset):

- **`File Name`:** File name of the source image (`Sp_XXX.jpg`) or of a second model version (`Sp_XXX_v2.jpg`; no second versions remain in the final dataset).
- **`Acceptance Rating`:** Classification of the source image (`Suitable`, `Conditionally Suitable`, `Unsuitable`).
- **`Image Processing`:** Type of image preprocessing (`Optimized`, `Optimization Off`, `Sorted Out`).
- **`3D Model Quality`:** Assessment of the generated 3D model (`Good`, `Acceptable`, `Poor / Failed`).
- **`Notes`:** Short remark on peculiarities, artefacts or reasons for exclusion (e.g. reconstructed hands/objects or deviations from the template).

To carry out this review and presentation efficiently, a local web application was developed in the `3DViewer/` folder. It shows the source photo and the interactive 3D model directly next to each other (`Default`), offers an explorer gallery (`Gallery` with adjustable tile size and photo/3D preview), shows in the right sidebar, directly below the CSV metadata, the mean ($M$) and standard deviation ($SD$) of the human ratings (`fear`, `disgust`, `approach_fear`, `approach_avoidance` from `data/preprocessed_human_ratings.csv`, taking missing values per participant into account), and allows sorting by the mean of each variable as well as filtering and editing the CSV metadata.

## 5. File and folder structure
```text
spider_3D/
├── data/
│   ├── manifest.csv                    # Central documentation table of the 114 final models
│   ├── preprocessed_human_ratings.csv  # Human ratings (fear, disgust, approach_fear, approach_avoidance)
│   ├── source_images/                  # Source images of the 114 final spiders (.jpg)
│   └── models/
│       ├── tripo/                      # 114 cleaned Tripo 3D models (2K, no PBR, .glb)
│       └── handmade/                   # Hand-made model (Spider_Anim.glb), not part of the 114 final models
├── Dissimilarity_and_MDS_arachnophobia/ # Similarity judgments and MDS data for 314 spider images (own README)
├── 3DViewer/                           # Local review and visualisation tool for photos, 3D models, ratings & CSV
├── docs/                               # Catalog page (GitHub Pages)
├── README.md                           # Repository overview and catalog
└── REPORT.md                           # This research report
```
