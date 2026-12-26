const examples = [
  {
    "dataset": "PISR",
    "label": "Black Loong",
    "key": "black-loong",
    "mean": 6.58,
    "accuracy": 88.77
  },
  {
    "dataset": "PISR",
    "label": "Lying Rabbit",
    "key": "lying-rabbit",
    "figure": 4,
    "mean": 7.08,
    "accuracy": 86.63
  },
  {
    "dataset": "PISR",
    "label": "Standing Rabbit",
    "key": "standing-rabbit",
    "mean": 9.88,
    "accuracy": 70.68
  },
  {
    "dataset": "NeRSP",
    "label": "Hedgehog",
    "key": "hedgehog",
    "mean": 9.33,
    "accuracy": 68.2
  },
  {
    "dataset": "NeRSP",
    "label": "Squirrel",
    "key": "squirrel",
    "mean": 9.99,
    "accuracy": 71.46
  },
  {
    "dataset": "NeRSP",
    "label": "Frog",
    "key": "frog",
    "mean": 13.73,
    "accuracy": 49.38
  },
  {
    "dataset": "MVPol-Normals",
    "label": "Snail",
    "key": "snail",
    "mean": 11.1,
    "accuracy": 63.08
  },
  {
    "dataset": "MVPol-Normals",
    "label": "Dog",
    "key": "dog",
    "figure": 4,
    "mean": 13.47,
    "accuracy": 49.02
  },
  {
    "dataset": "MVPol-Normals",
    "label": "Bird",
    "key": "bird",
    "mean": 9.26,
    "accuracy": 64.55
  },
  {
    "dataset": "SfPUEL",
    "label": "Dragon",
    "key": "dragon",
    "figure": 3,
    "mean": 7.24,
    "accuracy": 77.14
  },
  {
    "dataset": "SfPUEL",
    "label": "Apple",
    "key": "apple",
    "mean": 4.64,
    "accuracy": 95.87
  },
  {
    "dataset": "SfPUEL",
    "label": "Armadillo",
    "key": "armadillo",
    "mean": 13.2,
    "accuracy": 53.14
  },
  {
    "dataset": "DeepSfP",
    "label": "Horse",
    "key": "horse",
    "mean": 14.07,
    "accuracy": 47.66
  },
  {
    "dataset": "DeepSfP",
    "label": "Vase",
    "key": "vase",
    "mean": 7.39,
    "accuracy": 79.01
  },
  {
    "dataset": "DeepSfP",
    "label": "Santa",
    "key": "santa",
    "mean": 6.55,
    "accuracy": 87.24
  },
  {
    "dataset": "SPW",
    "label": "Doorway",
    "key": "doorway",
    "mean": 5.98,
    "accuracy": 91.45
  },
  {
    "dataset": "SPW",
    "label": "Atrium sign",
    "key": "atrium",
    "mean": 5.76,
    "accuracy": 92.84
  },
  {
    "dataset": "SPW",
    "label": "Book return",
    "key": "book-return",
    "figure": 3,
    "mean": 7.00,
    "accuracy": 89.66
  }
];

// Single-view mean angular error in degrees, matched by test sample ID.
const comparisonScores = {
  'black-loong': {'sfp-wild': 37.28, 'sfpuel': 56.70, 'sfpsnet': 46.87, 'marigold': 11.25, 'moge': 12.66, 'metric3d': 12.89},
  'squirrel': {'sfp-wild': 18.07, 'sfpuel': 27.33, 'sfpsnet': 24.35, 'marigold': 14.34, 'moge': 11.26, 'metric3d': 11.20},
  'snail': {'sfp-wild': 19.46, 'sfpuel': 20.05, 'sfpsnet': 13.98, 'marigold': 13.85, 'moge': 16.52, 'metric3d': 19.43},
  'santa': {'sfp-wild': 12.40, 'sfpuel': 13.42, 'sfpsnet': 7.30, 'marigold': 8.22, 'moge': 8.51, 'metric3d': 7.21},
  'dragon': {'sfp-wild': 7.82, 'sfpuel': 9.89, 'sfpsnet': 11.64, 'marigold': 11.46, 'moge': 7.96, 'metric3d': 8.96},
  'doorway': {'sfp-wild': 13.60, 'sfpuel': 38.35, 'sfpsnet': 13.12, 'marigold': 8.42, 'moge': 10.61, 'metric3d': 6.20}
};
