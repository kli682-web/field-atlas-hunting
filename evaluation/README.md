# How I selected the offline classifier

The decision was which pipeline to embed in a New Zealand field camera. I compared the University of Waikato's Aotearoa Species Classifier with the project's earlier BioCLIP 2 pipeline configured for 1,000 species. Each processed the same local files on a Windows CPU. The earlier pipeline's results apply to that configuration.

## Reproduce the counts

With Python 3 installed, run this command from the repository root. It reads the included CSV with the standard library and works offline.

```sh
python evaluation/summarise.py
```

The CSV contains the recorded ranks, catalogue coverage and public sources. You can inspect any missed observation and check both pipelines against the same reference. The script recounts the saved predictions. [Per-photo data](observations.csv)

## How to read the results

- The labelled set contains 24 bird photos and 24 plant photos. Two synthetic controls, a grey field and a checkerboard, are counted separately.
- The reference for each field photo is the taxon on its iNaturalist observation. The comparison matched taxon IDs where available or an exact case-insensitive scientific name. A blank rank means the reference was absent from the returned candidates.
- Top three counts a reference ranked first, second or third even when the pipeline marked the photo as low confidence. The user still confirms the result. The `accepted` columns record each pipeline's own confidence handling.
- On the 33 shared-catalogue photos, Waikato ranked the reference first on 29 and BioCLIP 2 on 26. On the full set the counts were 40 and 26. Catalogue coverage mattered to the product decision.
- These were openly shared observations from one region, sampled for a prototype. Nine labelled photos were observed on or before the Waikato model release. The exercise measures performance on these specific examples and does not establish general accuracy or independent training-set exclusion.

The original photos remain with their photographers. The per-row links lead to the source observations. The Waikato team provides the pretrained model and its licence. [Upstream classifier](https://github.com/Waikato/aotearoa-species-classifier#licence)
