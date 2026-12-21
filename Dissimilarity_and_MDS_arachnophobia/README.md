# Dissimilarity and MDS data: spider-related images (arachnophobia)

Data for:

> Zhang M, Pegler D, Karner A, Lor CS, Scharnowski F, Melinscak F. (2026).
> Mapping mental representations of fear-relevant stimuli through similarity modeling.
> *Journal of Affective Disorders* 415, 122490. https://doi.org/10.1016/j.jad.2026.122490

Similarity judgments for 314 spider-related images were collected online with the
Spatial Arrangement Method (SpAM) and analysed with metric multidimensional scaling
(MDS). The study has two phases: an exploratory phase (initial MDS, choice of
dimensionality) and a confirmatory phase (new participants, MDS refitted with the
hyperparameters fixed in phase 1). A 5-dimensional solution was selected (BIC); the
confirmatory solution has Stress-1 = 0.219.

## Folder structure

```
├── 1_Exploratory/
│   ├── exp_raw_judgments.csv        raw SpAM placements
│   ├── exp_all_dist_avg.csv         314 x 314 averaged dissimilarity matrix
│   ├── exp_all_dist_avg_noise.csv   noise variant of the matrix
│   └── dim{i}_dim{j}.png            5-D MDS solution, all dimension pairs
└── 2_Confirmatory/
    ├── cfa_raw_judgments.csv        raw SpAM placements
    ├── cfa_all_dist_avg.csv         314 x 314 averaged dissimilarity matrix
    ├── cfa_all_dist_avg_noise.csv   noise variant of the matrix
    ├── dim{i}_dim{j}.png            5-D MDS solution, all dimension pairs
    └── aligned_dim{i}_dim{j}.png    confirmatory solution Procrustes-aligned to the exploratory one
```

`i`, `j` = 1 to 5 (`dim1_dim2` ... `dim4_dim5`, 10 plots per set).

## Files

### `*_raw_judgments.csv`

One row per image placement: 51,120 rows = 355 participants x 9 trials x 16 images.

| Column | Meaning |
|---|---|
| (unnamed first column) | Row index |
| `hash_ids$anon_ids` | Hashed, anonymised participant ID |
| `trial` | Trial (`t1` to `t9`) |
| `img_pos` | Image slot within the trial (`image1` to `image16`) |
| `img_spider` | Image ID (`Sp_001` ...); 314 unique images |
| `fin_x`, `fin_y` | Final position on the canvas, standardised to x in [-50, 50], y in [-37.5, 37.5] |
| `ini_x`, `ini_y` | Starting position, same coordinates |
| `move_dist` | Distance between start and final position |

In each trial a participant saw 16 images (1.5 s each), then arranged them on a
canvas so that similar images are close together and dissimilar ones far apart.
Trials were assigned with an incomplete block design (best-of-greedy algorithm), so
that every image pair is covered at least once per batch of about 71 participants.
Each participant completed one extra repeated trial (10 in total) to assess
reliability; only 9 distinct trials per participant appear here.

### `*_all_dist_avg.csv`

Symmetric 314 x 314 matrix (rows and columns are image IDs, zero diagonal, no
missing values). Per participant, dissimilarity is the Euclidean distance between two
images' final positions on the standardised canvas. The matrix is the average over all
participants who saw the pair. This is the input to the metric MDS (symmetric, ratio
scaling, defaults otherwise: 1000 max iterations, convergence threshold 1e-6,
unweighted).

### `*_all_dist_avg_noise.csv`

Same layout, noise variant of the averaged matrix.


### PNG files

Scatter plots of pairs of MDS dimensions (images in place of points). The `aligned_*`
plots show the confirmatory configuration after Procrustes alignment to the
exploratory configuration. Dimensions are ordered by coordinate variance.

## Samples

| Phase | Participants analysed | Notes |
|---|---|---|
| Exploratory | 355 (of 434 who completed; 79 excluded) | 55 nationalities, age 18 to 68 |
| Confirmatory | 350 | 46 nationalities, age 18 to 78 |

Participants were selected from a Prolific prescreening (Fear of Spiders
Questionnaire) by rejection sampling to give an approximately uniform spread of
spider-fear scores.

## Key results

- Confirmatory 5-D solution: Stress-1 = 0.219, R² = 0.432, 63.1% of reproducible variance.
- Exploratory 5-D solution: Stress-1 = 0.212, R² = 0.484, 66.2% of reproducible variance.
- Exploratory vs confirmatory model-implied distances: r = 0.84 (Mantel test).
- Confirmatory: dimensions 1, 2, 3, 5 predict mean image fear ratings (R² = 0.662); dimension 4 does not.

## Related resources

- OSF project (data, demographics, all dimension plots): https://osf.io/3azbm/
- Stimulus images: https://osf.io/vmuza/
- Fear / disgust / approach ratings (SpiDa, 313 images): https://osf.io/zw2yg/
- Experiment, participant selection and analysis code (PsychoPy experiments, best-of-greedy design, rejection sampling, MDS analysis, learning curves): https://github.com/univiemops/roast-spam-analysis

## Loading the data

```python
import pandas as pd

raw = pd.read_csv("1_Exploratory/exp_raw_judgments.csv")
dist = pd.read_csv("1_Exploratory/exp_all_dist_avg.csv", index_col=0)
```

## Citation and license

Please cite the paper above.

The data are released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)
(as stated on the OSF project). The article itself is open access under CC BY 4.0.
