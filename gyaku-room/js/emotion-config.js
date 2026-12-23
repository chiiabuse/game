// Initial emotion values and command/personality tuning.
export const emotionDefaults = {
  "evil": {
    "hate": 18,
    "satisfaction": 45,
    "fear": 5
  },
  "normal": {
    "hate": 0,
    "satisfaction": 28,
    "fear": 25
  },
  "red": {
    "hate": 6,
    "satisfaction": 32,
    "fear": 28
  },
  "white": {
    "hate": 12,
    "satisfaction": 45,
    "fear": 14
  }
};

export const emotionDeltas = {
  "treat": [0, 0, 0],
  "snack": [-15, 35, -8],
  "scold": [
    9,
    -9,
    7
  ],
  "poke": [
    9.1,
    -12,
    8
  ],
  "blanket": [
    11,
    -22,
    8
  ],
  "tease": [
    15,
    -24,
    6
  ],
  "ignore": [
    7,
    -15,
    4
  ],
  "shift": [
    7,
    -12,
    6
  ],
  "toy": [
    14,
    -23,
    7
  ],
  "shoo": [3, -4, 4],
  "clap": [
    12,
    -10,
    20
  ],
  "restore": [-4, 23, -10],
  "feed": [-4, 25, -5],
  "yanpaaFeed": [25, -20, 20],
  "disciplineFeed": [12, -5, 8],
  "pet": [-6, 14, -18],
  "washBody": [-18, 20, -24],
  "gift": [-5, 22, -10],
  "pochette": [-5, 24, -9],
  "sasumata": [-5, 24, -9],
  "cape": [-5, 24, -9],
  "takeCape": [14, -24, 8],
  "takeSasumata": [14, -24, 8],
  "takePochette": [
    14,
    -24,
    8
  ],
  "kick": [67.2,-53,40],
  "pluck": [20,-20,25],
  "ballHit": [44.8,-35,28],
  "assistJiku": [-10,20,-6],
  "roughJiku": [80,-70,30],
  "roughToilet": [0,0,34],
  "slap": [
    22.4,
    -18,
    18
  ]
};

export const personalityMultipliers = {
  "evil": [
    1.4,
    1,
    0.7
  ],
  "normal": [
    0.6,
    1,
    1.15
  ],
  "red": [
    0.8,
    1.1,
    1.2
  ],
  "white": [
    1.15,
    1.3,
    1
  ]
};

// Amplify only recent consecutive uses; lifetime counts remain display/history data.
export const repeatLimits={step:.05,maxMultiplier:1.2,windowSeconds:60};
export const hateRules={strongThreshold:58,strongDecayPerSecond:.6,decayPerSecond:.2,treatmentReliefPerDamage:.4};

emotionDefaults.buna={...emotionDefaults.normal};
personalityMultipliers.buna=[...personalityMultipliers.normal];
