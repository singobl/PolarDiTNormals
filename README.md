<div align="center">

# PolarDiTNormals

### Shape from Polarization via Physics-Guided Pixel-Space Flow Matching

[Baolin Wang](https://orcid.org/0009-0004-7031-2883) · [Jipeng Huang](https://orcid.org/0000-0001-5519-9561) · [Cheng Zhou](https://orcid.org/0000-0001-6434-1048)

School of Physics, Northeast Normal University

**[Interactive project page](https://singobl.github.io/PolarDiTNormals/)** &nbsp; · &nbsp; [Single-view results](#single-view-results) &nbsp; · &nbsp; [Comparisons](#method-comparisons) &nbsp; · &nbsp; [Benchmarks](#benchmarks)

<img src="docs/assets/turntable.webp" width="100%" alt="Rotating normal renderings of Black Loong, Hedgehog and Lying Rabbit">

*Black Loong · Hedgehog · Lying Rabbit*

</div>

PolarDiTNormals estimates a surface normal at each pixel from four polarization images captured at a single viewpoint. A flow model refines the normal field directly in pixel space.

For the turntable above, we fuse predictions from multiple calibrated views on a surface built from object silhouettes. The animation can smooth fine details. All reported scores use the original single-view predictions.

## Single-view results

These views match Figures 3 and 4 of the paper. Each column pairs an intensity preview with the normal map predicted by PolarDiTNormals-H in three steps. Mean angular error is computed over the valid pixels of each image.

| SPW · Fig. 3 | PISR · Fig. 4 | MVPol-Normals · Fig. 4 |
| :---: | :---: | :---: |
| ![Book return intensity](docs/assets/samples/book-return-intensity.webp) | ![Lying Rabbit intensity](docs/assets/samples/lying-rabbit-intensity.webp) | ![Dog intensity](docs/assets/samples/dog-intensity.webp) |
| ![Book return normals](docs/assets/samples/book-return-normal.webp) | ![Lying Rabbit normals](docs/assets/samples/lying-rabbit-normal.webp) | ![Dog normals](docs/assets/samples/dog-normal.webp) |
| Book return · 7.00° | Lying Rabbit · 7.08° | Dog · 13.47° |

[Explore 18 examples across six datasets →](https://singobl.github.io/PolarDiTNormals/#gallery)

## Method comparisons

**Dragon · SfPUEL · Fig. 3** — This example from the middle row of Figure 3 shows a view where PolarDiTNormals-H at three steps has lower mean angular error than the six baselines shown. Rankings can differ across the test set.

| Ground truth | SfP-Wild | SfPUEL | SfPSNet |
| :---: | :---: | :---: | :---: |
| ![Ground truth](docs/assets/comparisons/dragon-gt.webp) | ![SfP-Wild](docs/assets/comparisons/dragon-sfp-wild.webp) | ![SfPUEL](docs/assets/comparisons/dragon-sfpuel.webp) | ![SfPSNet](docs/assets/comparisons/dragon-sfpsnet.webp) |
| Reference | 7.82° | 9.89° | 11.64° |
| **PolarDiTNormals-H** | **Marigold V2** | **MoGe-2** | **Metric3D-V2** |
| ![PolarDiTNormals-H](docs/assets/samples/dragon-normal.webp) | ![Marigold V2](docs/assets/comparisons/dragon-marigold.webp) | ![MoGe-2](docs/assets/comparisons/dragon-moge.webp) | ![Metric3D-V2](docs/assets/comparisons/dragon-metric3d.webp) |
| **7.24°** | 11.46° | 7.96° | 8.96° |

[Inspect the same detail across eight maps on six datasets →](https://singobl.github.io/PolarDiTNormals/#comparisons)

## Benchmarks

PolarDiTNormals-H with three inference steps. The last column reports the percentage of valid pixels with angular error below 11.25°.

| Test set | Mean angular error ↓ | Below 11.25° ↑ |
| :--- | ---: | ---: |
| SfPUEL | 7.04° | 84.70% |
| SPW | 12.38° | 74.49% |
| DeepSfP | 10.56° | 67.77% |

[Compare one to four inference steps →](https://singobl.github.io/PolarDiTNormals/#benchmarks)

---

This repository presents selected results. Training code, inference code and model weights are not included.
