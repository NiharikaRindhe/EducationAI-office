export const MODULES = [
  {
    "id": "CH03-L01",
    "title": "Proportionality Recap",
    "activities": [
      "CH03-S01"
    ]
  },
  {
    "id": "CH03-L02",
    "title": "Map Scale and Geographical Distance",
    "activities": [
      "CH03-S02",
      "CH03-S03"
    ]
  },
  {
    "id": "CH03-L03",
    "title": "Classroom Map Making",
    "activities": [
      "CH03-S04"
    ]
  },
  {
    "id": "CH03-L04",
    "title": "Multi-Ingredient Ratio Lab",
    "activities": [
      "CH03-S05",
      "CH03-S06",
      "CH03-S07"
    ]
  },
  {
    "id": "CH03-L05",
    "title": "Sharing Time, Books and Money",
    "activities": [
      "CH03-S08",
      "CH03-S09"
    ]
  },
  {
    "id": "CH03-L06",
    "title": "Triangle Ratio Studio",
    "activities": [
      "CH03-S10",
      "CH03-S11"
    ]
  },
  {
    "id": "CH03-L07",
    "title": "Construct and Survey Pie Charts",
    "activities": [
      "CH03-S12",
      "CH03-S13"
    ]
  },
  {
    "id": "CH03-L08",
    "title": "Read Pie Charts",
    "activities": [
      "CH03-S14"
    ]
  },
  {
    "id": "CH03-L09",
    "title": "Direct and Inverse Proportions",
    "activities": [
      "CH03-S15",
      "CH03-S16"
    ]
  },
  {
    "id": "CH03-L10",
    "title": "Workforce, Pumps and Provisions",
    "activities": [
      "CH03-S17",
      "CH03-S18",
      "CH03-S19"
    ]
  },
  {
    "id": "CH03-L11",
    "title": "Combined Unequal Work Rates",
    "activities": [
      "CH03-S20"
    ]
  },
  {
    "id": "CH03-L12",
    "title": "Fixed Total Arrangements",
    "activities": [
      "CH03-S21"
    ]
  }
];
export const ACTIVITIES = [
  {
    "id": "CH03-S01",
    "num": 1,
    "title": "Idli Batter – Equivalent Ratio Lab",
    "idea": "How can two batches of different sizes have the same ingredient proportions?",
    "source": "55, §3.1",
    "module": "CH03-L01",
    "steps": [
      "Build 6:3 and 4:2 in separate bowls.",
      "Predict whether the proportions match.",
      "Group each batch into units of 2 rice and 1 dal.",
      "Reveal 6×2 and 3×4.",
      "Change only one ingredient and test again."
    ],
    "guard": "All quantities are model quantities; identical proportions alone do not guarantee identical taste. Do not divide by zero.",
    "expected": "6:3 = 4:2 = 2:1; both cross-products equal 12. Equal scaling preserves composition, while an independent change generally does not.",
    "challenge": "Make a 15-cup abstract batch with ratio 2:1 (10 cups rice, 5 cups dal).",
    "presets": [
      {
        "id": "source",
        "label": "6:3 and 4:2",
        "mode": "idli",
        "values": {
          "a": 6,
          "b": 3,
          "c": 4,
          "d": 2
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "scale",
        "label": "Scale both",
        "mode": "idliScale",
        "values": {
          "a": 6,
          "b": 3,
          "k": 2
        },
        "sliders": [
          {
            "key": "k",
            "label": "Multiplier",
            "min": 0.5,
            "max": 5,
            "step": 0.5,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Change ingredients",
        "mode": "idli",
        "values": {
          "a": 6,
          "b": 3,
          "c": 4,
          "d": 2
        },
        "sliders": [
          {
            "key": "a",
            "label": "Rice A",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "cups"
          },
          {
            "key": "b",
            "label": "Dal A",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "cups"
          },
          {
            "key": "c",
            "label": "Rice B",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "cups"
          },
          {
            "key": "d",
            "label": "Dal B",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "cups"
          }
        ],
        "origin": "custom"
      },
      {
        "id": "challenge",
        "label": "15 cups",
        "mode": "idliTotal",
        "values": {
          "amount": 15
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Total cups",
            "min": 3,
            "max": 60,
            "step": 3,
            "unit": "cups"
          }
        ],
        "origin": "extension"
      }
    ],
    "answer": "10;5",
    "question": "For 15 cups at 2:1, enter rice and dal cups."
  },
  {
    "id": "CH03-S02",
    "num": 2,
    "title": "Representative Fraction – Map Scale Converter",
    "idea": "How does one centimetre on a map represent many kilometres on the ground?",
    "source": "56, §3.2",
    "module": "CH03-L02",
    "steps": [
      "Read RF 1:60,00,000.",
      "Convert 60,00,000 cm to m then km.",
      "Predict the distance for a 2.5 cm segment.",
      "Reveal the corresponding ground length.",
      "Reverse the process from 180 km."
    ],
    "guard": "RF terms are dimensionless only after conversion to the same unit; model cm are not raw screen pixels. Use a positive RF denominator.",
    "expected": "At this RF 1 cm represents 60 km, 2.5 cm represents 150 km, and 180 km represents 3 cm.",
    "challenge": "At RF 1:25,00,000 find the ground distance of 4 cm (100 km).",
    "presets": [
      {
        "id": "source",
        "label": "1 cm",
        "mode": "rfForward",
        "values": {
          "rf": 6000000,
          "distance": 1
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "two",
        "label": "2.5 cm",
        "mode": "rfForward",
        "values": {
          "rf": 6000000,
          "distance": 2.5
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "reverse",
        "label": "180 km",
        "mode": "rfReverse",
        "values": {
          "rf": 6000000,
          "distance": 180
        },
        "sliders": [
          {
            "key": "distance",
            "label": "Ground distance",
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "km"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Explore RF",
        "mode": "rfForward",
        "values": {
          "rf": 2500000,
          "distance": 4
        },
        "sliders": [
          {
            "key": "rf",
            "label": "RF denominator",
            "min": 100000,
            "max": 10000000,
            "step": 100000,
            "unit": ""
          },
          {
            "key": "distance",
            "label": "Map distance",
            "min": 0,
            "max": 20,
            "step": 0.1,
            "unit": "cm"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "100",
    "question": "At 1:25,00,000, find km for 4 cm."
  },
  {
    "id": "CH03-S03",
    "num": 3,
    "title": "Same Journey, Different Maps – Virtual Atlas",
    "idea": "Why does the same geographical distance have different lengths on different maps?",
    "source": "56–57, §3.2",
    "module": "CH03-L02",
    "steps": [
      "Select fictional points A and B separated by 240 km in the model.",
      "Measure them at 1:60,00,000.",
      "Switch to 1:30,00,000 and predict the new map length.",
      "Compare converted distances.",
      "Trace a longer road and distinguish route distance."
    ],
    "guard": "The textbook map says “Map not to scale”; do not calculate exact Bengaluru–Chennai or Mangaluru–Chennai distances from that illustration. Synthetic data or educator-approved calibrated maps only; route length is not geographical straight-line distance.",
    "expected": "4 cm and 8 cm correspond to the same 240 km; zoom changes screen size, not ground distance.",
    "challenge": "At RF 1:80,00,000 find map length for the same pair (3 cm).",
    "presets": [
      {
        "id": "source",
        "label": "240 km pair",
        "mode": "atlas",
        "values": {
          "ground": 240,
          "rf": 6000000,
          "rf2": 3000000,
          "zoom": 1,
          "road": 0
        },
        "sliders": [
          {
            "key": "zoom",
            "label": "Screen zoom",
            "min": 0.5,
            "max": 1.5,
            "step": 0.1,
            "unit": ""
          },
          {
            "key": "road",
            "label": "Show winding road",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "synthetic"
      },
      {
        "id": "other",
        "label": "1:80,00,000",
        "mode": "atlas",
        "values": {
          "ground": 240,
          "rf": 6000000,
          "rf2": 8000000,
          "zoom": 1,
          "road": 1
        },
        "sliders": [
          {
            "key": "zoom",
            "label": "Screen zoom",
            "min": 0.5,
            "max": 1.5,
            "step": 0.1,
            "unit": ""
          }
        ],
        "origin": "synthetic"
      },
      {
        "id": "custom",
        "label": "Change scales",
        "mode": "atlas",
        "values": {
          "ground": 240,
          "rf": 6000000,
          "rf2": 3000000,
          "zoom": 1,
          "road": 1
        },
        "sliders": [
          {
            "key": "ground",
            "label": "Model distance",
            "min": 30,
            "max": 300,
            "step": 10,
            "unit": "km"
          },
          {
            "key": "rf",
            "label": "Scale A denominator",
            "min": 1000000,
            "max": 10000000,
            "step": 100000,
            "unit": ""
          },
          {
            "key": "rf2",
            "label": "Scale B denominator",
            "min": 1000000,
            "max": 10000000,
            "step": 100000,
            "unit": ""
          }
        ],
        "origin": "synthetic"
      }
    ],
    "answer": "3",
    "question": "At 1:80,00,000, find map cm for 240 km."
  },
  {
    "id": "CH03-S04",
    "num": 4,
    "title": "Classroom Map Maker – Scale 1:50",
    "idea": "How can an entire classroom fit on a small drawing without distorting its layout?",
    "source": "57, Map Making Activity",
    "module": "CH03-L03",
    "steps": [
      "Start with a fictional 8 m × 6 m room.",
      "Convert each dimension to cm.",
      "Draw the 1:50 floor outline.",
      "Place a 2 m × 1 m desk and other symbols at scaled locations.",
      "Measure and compare with the original model."
    ],
    "guard": "Use fictional or voluntary classroom dimensions, not home addresses; prevent out-of-bounds placements; overlapping ceiling and floor symbols may be valid if labeled. Drawing units remain separate from screen zoom.",
    "expected": "Room outline 16 cm × 12 cm; desk 4 cm × 2 cm; all corresponding positions use the same scale.",
    "challenge": "Place a desk 1.5 m from a wall (3 cm on the plan).",
    "presets": [
      {
        "id": "class",
        "label": "1:50 classroom",
        "mode": "classroom",
        "values": {
          "length": 8,
          "width": 6,
          "rf": 50,
          "deskL": 2,
          "deskW": 1,
          "x": 1.5,
          "y": 2
        },
        "sliders": [
          {
            "key": "x",
            "label": "Desk from left wall",
            "min": 0,
            "max": 12,
            "step": 0.1,
            "unit": "m"
          },
          {
            "key": "y",
            "label": "Desk from lower wall",
            "min": 0,
            "max": 12,
            "step": 0.1,
            "unit": "m"
          }
        ],
        "origin": "synthetic"
      },
      {
        "id": "custom",
        "label": "Design room",
        "mode": "classroom",
        "values": {
          "length": 8,
          "width": 6,
          "rf": 50,
          "deskL": 2,
          "deskW": 1,
          "x": 1.5,
          "y": 2
        },
        "sliders": [
          {
            "key": "length",
            "label": "Room length",
            "min": 3,
            "max": 12,
            "step": 0.5,
            "unit": "m"
          },
          {
            "key": "width",
            "label": "Room width",
            "min": 3,
            "max": 10,
            "step": 0.5,
            "unit": "m"
          },
          {
            "key": "rf",
            "label": "Scale denominator",
            "min": 25,
            "max": 100,
            "step": 25,
            "unit": ""
          },
          {
            "key": "deskL",
            "label": "Desk length",
            "min": 0.5,
            "max": 3,
            "step": 0.5,
            "unit": "m"
          },
          {
            "key": "deskW",
            "label": "Desk width",
            "min": 0.5,
            "max": 2,
            "step": 0.5,
            "unit": "m"
          },
          {
            "key": "x",
            "label": "Desk from left wall",
            "min": 0,
            "max": 12,
            "step": 0.1,
            "unit": "m"
          },
          {
            "key": "y",
            "label": "Desk from lower wall",
            "min": 0,
            "max": 12,
            "step": 0.1,
            "unit": "m"
          }
        ],
        "origin": "synthetic"
      }
    ],
    "answer": "3",
    "question": "At 1:50, how many cm represent 1.5 m? Place the desk accordingly."
  },
  {
    "id": "CH03-S05",
    "num": 5,
    "title": "Spice Mix – Four-Term Ratio Kitchen",
    "idea": "What happens to all ingredients when only two red chillies are available?",
    "source": "57–58, §3.3",
    "module": "CH03-L04",
    "steps": [
      "Build 8:4:2:1.",
      "Set chillies to 2.",
      "Predict the three other amounts.",
      "Apply a common factor of 1/2.",
      "Unlock one ingredient and compare the relative amounts."
    ],
    "guard": "Retain the ordered ingredients and their own units; the recipe ratio uses stated measurement quantities, not total physical volume or mass; fractional spoons permitted.",
    "expected": "4:2:1:0.5 is proportional to 8:4:2:1. The reference ingredient determines the factor for all four terms.",
    "challenge": "If only 6 chillies are available, find the other amounts (12 spoons coriander, 3 spoons dal, 1.5 spoons methi).",
    "presets": [
      {
        "id": "source",
        "label": "2 chillies",
        "mode": "spice",
        "values": {
          "w1": 8,
          "w2": 4,
          "w3": 2,
          "w4": 1,
          "amount": 2,
          "ref": 1
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Chillies",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "count"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "six",
        "label": "6 chillies",
        "mode": "spice",
        "values": {
          "w1": 8,
          "w2": 4,
          "w3": 2,
          "w4": 1,
          "amount": 6
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "unlinked",
        "label": "Change one ingredient",
        "mode": "spiceCompare",
        "values": {
          "a": 4,
          "b": 2,
          "c": 1,
          "d": 0.5
        },
        "sliders": [
          {
            "key": "a",
            "label": "Coriander",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "unit": "spoons"
          },
          {
            "key": "b",
            "label": "Chillies",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "count"
          },
          {
            "key": "c",
            "label": "Dal",
            "min": 0.5,
            "max": 10,
            "step": 0.5,
            "unit": "spoons"
          },
          {
            "key": "d",
            "label": "Methi",
            "min": 0.5,
            "max": 10,
            "step": 0.5,
            "unit": "spoons"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "12;3;1.5",
    "question": "With 6 chillies, enter coriander, dal and methi amounts."
  },
  {
    "id": "CH03-S06",
    "num": 6,
    "title": "Purple Paint Studio – Given Ingredient or Given Total",
    "idea": "How is solving from one ingredient different from dividing a whole mixture?",
    "source": "58 Example 1; 59 Example 4",
    "module": "CH03-L04",
    "steps": [
      "Set red:blue:white = 2:3:5.",
      "Use 10 L white to find one part.",
      "Fill red and blue and compute total.",
      "Switch to a 50 mL total.",
      "Divide by 10 ratio parts and fill each colour."
    ],
    "guard": "Normalize units before calculation; colour is illustrative, volume additivity is a simplified model, and actual pigment colour is not predicted.",
    "expected": "Known white 10 L gives 4 L red, 6 L blue and 20 L total. A 50 mL total gives 10, 15 and 25 mL.",
    "challenge": "Make 120 mL using the same ratio (24, 36, 60 mL).",
    "presets": [
      {
        "id": "white",
        "label": "10 L white",
        "mode": "paintKnown",
        "values": {
          "w1": 2,
          "w2": 3,
          "w3": 5,
          "amount": 10
        },
        "sliders": [
          {
            "key": "amount",
            "label": "White paint",
            "min": 1,
            "max": 50,
            "step": 1,
            "unit": "L"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "total",
        "label": "50 mL total",
        "mode": "paintTotal",
        "values": {
          "w1": 2,
          "w2": 3,
          "w3": 5,
          "amount": 50
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Total paint",
            "min": 10,
            "max": 200,
            "step": 10,
            "unit": "mL"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Change ratio",
        "mode": "paintTotal",
        "values": {
          "w1": 2,
          "w2": 3,
          "w3": 5,
          "amount": 120
        },
        "sliders": [
          {
            "key": "w1",
            "label": "Ratio part 1",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w2",
            "label": "Ratio part 2",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w3",
            "label": "Ratio part 3",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "amount",
            "label": "Total paint",
            "min": 10,
            "max": 200,
            "step": 10,
            "unit": "mL"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "24;36;60",
    "question": "For 120 mL, enter red, blue, white."
  },
  {
    "id": "CH03-S07",
    "num": 7,
    "title": "Concrete Mix – Batch Scaling and Total Allocation",
    "idea": "How can a fractional ratio be scaled without changing composition?",
    "source": "58 Example 2; 59 Example 3",
    "module": "CH03-L04",
    "steps": [
      "Build 1:1.5:3.",
      "Scale to 3 bags of cement.",
      "Compute all three amounts and the nominal total.",
      "Switch to 110 abstract units.",
      "Divide by 5.5 and allocate every part."
    ],
    "guard": "This is a textbook arithmetic model, not a concrete mix design, engineering strength claim or physical yield estimate; use like abstract units.",
    "expected": "3,4.5,9 bags; nominal total 16.5 bag-equivalents. For 110 units: 20,30,60; equivalent ratio 2:3:6.",
    "challenge": "Allocate 55 abstract units (10,15,30).",
    "presets": [
      {
        "id": "cement",
        "label": "3 cement bags",
        "mode": "concreteKnown",
        "values": {
          "w1": 1,
          "w2": 1.5,
          "w3": 3,
          "amount": 3
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Cement",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "bag-equivalent"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "total",
        "label": "110 units",
        "mode": "concreteTotal",
        "values": {
          "w1": 1,
          "w2": 1.5,
          "w3": 3,
          "amount": 110
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Batch total",
            "min": 5,
            "max": 220,
            "step": 5,
            "unit": "units"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Adjust ratio",
        "mode": "concreteTotal",
        "values": {
          "w1": 1,
          "w2": 1.5,
          "w3": 3,
          "amount": 55
        },
        "sliders": [
          {
            "key": "w1",
            "label": "Ratio part 1",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w2",
            "label": "Ratio part 2",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w3",
            "label": "Ratio part 3",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "amount",
            "label": "Batch total",
            "min": 5,
            "max": 220,
            "step": 5,
            "unit": "units"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "10;15;30",
    "question": "For 55 abstract units, enter cement, sand, gravel."
  },
  {
    "id": "CH03-S08",
    "num": 8,
    "title": "Cricket Practice – Ratio Time Planner",
    "idea": "How can four activities share a fixed practice session?",
    "source": "60 Figure it Out Q1",
    "module": "CH03-L05",
    "steps": [
      "Enter 3:4:3:5.",
      "Count 15 parts.",
      "Predict minutes per part.",
      "Fill warm-up/cool-down, batting, bowling and fielding.",
      "Resize the session while preserving the ratio."
    ],
    "guard": "Warm-up/cool-down is one combined category as in source; if an integer-minute constraint is enabled, flag nonintegral exact splits.",
    "expected": "10 min per part; 30,40,30,50 minutes, total 150.",
    "challenge": "Plan a 120-minute session (24,32,24,40 minutes).",
    "presets": [
      {
        "id": "source",
        "label": "150 minutes",
        "mode": "cricket",
        "values": {
          "w1": 3,
          "w2": 4,
          "w3": 3,
          "w4": 5,
          "amount": 150
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Practice time",
            "min": 30,
            "max": 240,
            "step": 5,
            "unit": "min"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Plan session",
        "mode": "cricket",
        "values": {
          "w1": 3,
          "w2": 4,
          "w3": 3,
          "w4": 5,
          "amount": 120,
          "whole": 0
        },
        "sliders": [
          {
            "key": "w1",
            "label": "Ratio part 1",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w2",
            "label": "Ratio part 2",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w3",
            "label": "Ratio part 3",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w4",
            "label": "Ratio part 4",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "amount",
            "label": "Practice time",
            "min": 30,
            "max": 240,
            "step": 5,
            "unit": "min"
          },
          {
            "key": "whole",
            "label": "Whole minutes only",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "24;32;24;40",
    "question": "For 120 minutes, enter four durations in order."
  },
  {
    "id": "CH03-S09",
    "num": 9,
    "title": "Library and Coin Counter – Multi-Part Allocation",
    "idea": "How can a known category reveal the whole, and how can counts differ from monetary value?",
    "source": "60 Figure it Out Q2–3",
    "module": "CH03-L05",
    "steps": [
      "Set Odiya:Hindi:English=3:2:1.",
      "Use 288 Odiya books to find other counts.",
      "Switch to 100 coins at 4:3:2:1.",
      "Allocate ₹10, ₹5, ₹2 and ₹1 coins.",
      "Multiply each count by face value and sum."
    ],
    "guard": "Books/coins are indivisible; reject infeasible allocations without silent rounding; coin count ratio is not value ratio.",
    "expected": "Library: 288,192,96 books, total 576. Coins: 40,30,20,10, values ₹400,150,40,10, total ₹600.",
    "challenge": "With 50 coins in the same ratio, find ₹300 total.",
    "presets": [
      {
        "id": "library",
        "label": "288 Odiya books",
        "mode": "library",
        "values": {
          "w1": 3,
          "w2": 2,
          "w3": 1,
          "amount": 288
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Odiya books",
            "min": 1,
            "max": 600,
            "step": 1,
            "unit": "books"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "coins",
        "label": "100 coins",
        "mode": "coins",
        "values": {
          "w1": 4,
          "w2": 3,
          "w3": 2,
          "w4": 1,
          "amount": 100
        },
        "sliders": [
          {
            "key": "amount",
            "label": "Number of coins",
            "min": 1,
            "max": 200,
            "step": 1,
            "unit": "coins"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Change coin ratio",
        "mode": "coins",
        "values": {
          "w1": 4,
          "w2": 3,
          "w3": 2,
          "w4": 1,
          "amount": 50
        },
        "sliders": [
          {
            "key": "w1",
            "label": "Ratio part 1",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w2",
            "label": "Ratio part 2",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w3",
            "label": "Ratio part 3",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w4",
            "label": "Ratio part 4",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "amount",
            "label": "Number of coins",
            "min": 1,
            "max": 200,
            "step": 1,
            "unit": "coins"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "300",
    "question": "For 50 coins, enter total rupee value."
  },
  {
    "id": "CH03-S10",
    "num": 10,
    "title": "Triangle Angle Ratio Constructor",
    "idea": "How can three angle weights determine a triangle's angles?",
    "source": "60 Example 5",
    "module": "CH03-L06",
    "steps": [
      "Enter 1:3:5.",
      "Split 180° into nine parts.",
      "Predict angles.",
      "Construct two rays from endpoints of a base.",
      "Change base length while holding angles fixed."
    ],
    "guard": "Positive angles only; zero or negative angles invalid; use exact angle values in calculations and tolerances only for rendering.",
    "expected": "Angles 20°,60°,100°; different base lengths produce similar triangles, not necessarily congruent.",
    "challenge": "Construct a triangle at ratio 2:3:4 (40°,60°,80°).",
    "presets": [
      {
        "id": "source",
        "label": "1:3:5",
        "mode": "angles",
        "values": {
          "w1": 1,
          "w2": 3,
          "w3": 5,
          "base": 6
        },
        "sliders": [
          {
            "key": "base",
            "label": "Base length",
            "min": 2,
            "max": 12,
            "step": 0.5,
            "unit": "units"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Build triangle",
        "mode": "angles",
        "values": {
          "w1": 2,
          "w2": 3,
          "w3": 4,
          "base": 6
        },
        "sliders": [
          {
            "key": "w1",
            "label": "Ratio part 1",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w2",
            "label": "Ratio part 2",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w3",
            "label": "Ratio part 3",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "base",
            "label": "Base length",
            "min": 2,
            "max": 12,
            "step": 0.5,
            "unit": "units"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "40;60;80",
    "question": "For 2:3:4, enter three angles."
  },
  {
    "id": "CH03-S11",
    "num": 11,
    "title": "Triangle Side Ratio – Possible or Impossible?",
    "idea": "Can every three side-length ratios form a triangle, and are scaled triangles congruent?",
    "source": "60 Figure it Out Q4–5",
    "module": "CH03-L06",
    "steps": [
      "Build 3:4:5 with scale 1.",
      "Build another at scale 2.",
      "Overlay or compare lengths.",
      "Attempt to join 1:3:5.",
      "Explain why the endpoints cannot meet."
    ],
    "guard": "All sides positive; equality in triangle inequality is degenerate. Avoid labeling unequal-size similar triangles as congruent.",
    "expected": "3:4:5 and 6:8:10 form similar, noncongruent triangles. 1+3<5, so 1:3:5 cannot form a triangle.",
    "challenge": "Test 2:3:5 (degenerate, no nonzero-area triangle) and 4:5:6 (valid).",
    "presets": [
      {
        "id": "valid",
        "label": "3:4:5",
        "mode": "sides",
        "values": {
          "w1": 3,
          "w2": 4,
          "w3": 5,
          "k": 2,
          "rotation": 0
        },
        "sliders": [
          {
            "key": "k",
            "label": "Scale",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "rotation",
            "label": "Rotation",
            "min": 0,
            "max": 360,
            "step": 15,
            "unit": "°"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "invalid",
        "label": "1:3:5",
        "mode": "sides",
        "values": {
          "w1": 1,
          "w2": 3,
          "w3": 5,
          "k": 1,
          "rotation": 0
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "flat",
        "label": "2:3:5",
        "mode": "sides",
        "values": {
          "w1": 2,
          "w2": 3,
          "w3": 5,
          "k": 1,
          "rotation": 0
        },
        "sliders": [],
        "origin": "extension"
      },
      {
        "id": "custom",
        "label": "Try sides",
        "mode": "sides",
        "values": {
          "w1": 4,
          "w2": 5,
          "w3": 6,
          "k": 2,
          "rotation": 0
        },
        "sliders": [
          {
            "key": "w1",
            "label": "Ratio part 1",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w2",
            "label": "Ratio part 2",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "w3",
            "label": "Ratio part 3",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "k",
            "label": "Scale",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "unit": ""
          },
          {
            "key": "rotation",
            "label": "Rotation",
            "min": 0,
            "max": 360,
            "step": 15,
            "unit": "°"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "degenerate;valid",
    "question": "Classify 2:3:5 and 4:5:6, in order (degenerate, valid or impossible)."
  },
  {
    "id": "CH03-S12",
    "num": 12,
    "title": "Pie Chart Constructor – Grades, Seasons and Channels",
    "idea": "How do category counts become angles in a circle?",
    "source": "60–62, §3.5; 62 Q1–2",
    "module": "CH03-L07",
    "steps": [
      "Enter grades 12,10,8,6,4.",
      "Simplify ratio to 6:5:4:3:2.",
      "Compute each angle.",
      "Draw successive sectors anticlockwise from a starting ray.",
      "Build season and channel charts independently."
    ],
    "guard": "Counts nonnegative and total positive; percentage input must sum to 100% or show validation; preserve exact angular values and use rounded display only.",
    "expected": "Grade angles 108°,90°,72°,54°,36°; season (summer,rainy,winter) 90°,120°,150°; channel angles 180°,90°,54°,36°; sum 360° in each case.",
    "challenge": "Create a chart with counts 5,10,15 (60°,120°,180°).",
    "presets": [
      {
        "id": "grades",
        "label": "Grades",
        "mode": "grades",
        "values": {
          "n1": 12,
          "n2": 10,
          "n3": 8,
          "n4": 6,
          "n5": 4
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "seasons",
        "label": "Seasons",
        "mode": "seasons",
        "values": {
          "n1": 90,
          "n2": 120,
          "n3": 150
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "channels",
        "label": "Channels",
        "mode": "channels",
        "values": {
          "n1": 50,
          "n2": 25,
          "n3": 15,
          "n4": 10
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Build counts",
        "mode": "pieCustom",
        "values": {
          "n1": 5,
          "n2": 10,
          "n3": 15
        },
        "sliders": [
          {
            "key": "n1",
            "label": "Category 1 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n2",
            "label": "Category 2 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n3",
            "label": "Category 3 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "custom"
      },
      {
        "id": "percent",
        "label": "Percent input",
        "mode": "piePercent",
        "values": {
          "n1": 50,
          "n2": 25,
          "n3": 25
        },
        "sliders": [
          {
            "key": "n1",
            "label": "Category 1 percent",
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n2",
            "label": "Category 2 percent",
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n3",
            "label": "Category 3 percent",
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "60;120;180",
    "question": "For 5,10,15 counts, enter angles."
  },
  {
    "id": "CH03-S13",
    "num": 13,
    "title": "Class Favourite Subjects – Survey and Pie Studio",
    "idea": "How does a survey become a meaningful pie chart?",
    "source": "62–63 Figure it Out Q3",
    "module": "CH03-L07",
    "steps": [
      "Choose the seven textbook subjects.",
      "Enter one vote per fictional participant.",
      "Tally counts and check total.",
      "Predict the largest sector and draw chart.",
      "Change one count and observe all angles."
    ],
    "guard": "No student names or actual survey collection required; use counts only; zero-vote category has zero angle; empty survey cannot produce a pie chart.",
    "expected": "Each vote belongs to one category; angle = count/total×360°. Every angle can change when the total changes.",
    "challenge": "Use sample counts 4,2,2,4,2,6,4 in source category order; compute 60°,30°,30°,60°,30°,90°,60°.",
    "presets": [
      {
        "id": "survey",
        "label": "Fictional votes",
        "mode": "survey",
        "values": {
          "n1": 4,
          "n2": 2,
          "n3": 2,
          "n4": 4,
          "n5": 2,
          "n6": 6,
          "n7": 4
        },
        "sliders": [
          {
            "key": "n1",
            "label": "Category 1 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n2",
            "label": "Category 2 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n3",
            "label": "Category 3 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n4",
            "label": "Category 4 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n5",
            "label": "Category 5 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n6",
            "label": "Category 6 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n7",
            "label": "Category 7 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "synthetic"
      },
      {
        "id": "empty",
        "label": "Start empty",
        "mode": "survey",
        "values": {
          "n1": 0,
          "n2": 0,
          "n3": 0,
          "n4": 0,
          "n5": 0,
          "n6": 0,
          "n7": 0
        },
        "sliders": [
          {
            "key": "n1",
            "label": "Category 1 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n2",
            "label": "Category 2 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n3",
            "label": "Category 3 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n4",
            "label": "Category 4 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n5",
            "label": "Category 5 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n6",
            "label": "Category 6 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          },
          {
            "key": "n7",
            "label": "Category 7 count",
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "synthetic"
      }
    ],
    "answer": "60;30;30;60;30;90;60",
    "question": "For counts 4,2,2,4,2,6,4, enter angles."
  },
  {
    "id": "CH03-S14",
    "num": 14,
    "title": "Pie Chart Detective – Sleep and School Transport",
    "idea": "Can you reconstruct quantities from sectors, even when the chart omits a label?",
    "source": "67 Q4; 68 Q5",
    "module": "CH03-L08",
    "steps": [
      "Compare the eight sleep chart sectors and match the provided hour options.",
      "Use a 24-hour dial to check the approximate fractions.",
      "Read 90°,120°,60°,60° on the transport chart.",
      "Find the remaining car angle and survey total from 18 car riders.",
      "Inspect whether taxis have a labeled category."
    ],
    "guard": "Sleep charts have no explicit colour legend and are approximate illustrations; use intended matching as qualified, not exact angular measurements or animal-health facts. No taxi category in source; do not relabel another sector.",
    "expected": "Sleep matches by position (top row 2.5,3.5,8,10.5; bottom row 13,15,18,20 h), inferred from relative sector sizes and the supplied options. Transport: bus most common, car 30° = 1/12, total 216, cycle and two-wheeler equal (36 each). Taxi count not specified.",
    "challenge": "If the same transport proportions represented 360 children, find bus count (120) and car count (30).",
    "presets": [
      {
        "id": "sleep",
        "label": "Sleep dials",
        "mode": "sleep",
        "values": {
          "index": 0,
          "guess": 2.5
        },
        "sliders": [
          {
            "key": "index",
            "label": "Chart index (0–7)",
            "min": 0,
            "max": 7,
            "step": 1,
            "unit": ""
          },
          {
            "key": "guess",
            "label": "Match hours",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "unit": "h"
          }
        ],
        "origin": "inferred-source"
      },
      {
        "id": "transport",
        "label": "Transport",
        "mode": "transport",
        "values": {
          "car": 18
        },
        "sliders": [
          {
            "key": "car",
            "label": "Car riders",
            "min": 1,
            "max": 60,
            "step": 1,
            "unit": "children"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "transfer",
        "label": "360 children",
        "mode": "transport",
        "values": {
          "car": 30
        },
        "sliders": [],
        "origin": "extension"
      }
    ],
    "answer": "120;30",
    "question": "For 360 children, enter bus and car counts."
  },
  {
    "id": "CH03-S15",
    "num": 15,
    "title": "Direct or Inverse? – Relationship Classifier",
    "idea": "Does a quantity increase or decrease proportionally, or is neither model appropriate?",
    "source": "63 Example 1; 64–65 Q1–2; 67 Q1–2",
    "module": "CH03-L09",
    "steps": [
      "Test 5 workers moving 4500 bricks in a day.",
      "Predict workforce for 18000 bricks.",
      "Compare each of the three textbook x-y tables by products.",
      "Fill the inverse table with constant 144.",
      "Classify the six scenarios and price 20 pencils."
    ],
    "guard": "Use nonzero x for inverse and ratio tests; fixed output vs fixed time must be explicit; petrol-distance direct only under constant fuel efficiency; reject arbitrary extrapolation.",
    "expected": "20 workers; table (i) and (iii) inverse, (ii) not inverse; missing y=12, x=3, y=4. Inverse pairs (i),(ii),(iv) in final Q1 under stated assumptions; 20 pencils cost ₹100.",
    "challenge": "Classify y=2x+3 (neither), y=5x (direct), y=60/x (inverse) for positive x.",
    "presets": [
      {
        "id": "bricks",
        "label": "Bricks",
        "mode": "bricks",
        "values": {
          "work": 18000
        },
        "sliders": [
          {
            "key": "work",
            "label": "Bricks in one day",
            "min": 900,
            "max": 36000,
            "step": 900,
            "unit": "bricks"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "pencils",
        "label": "Pencils",
        "mode": "pencils",
        "values": {
          "n": 20
        },
        "sliders": [
          {
            "key": "n",
            "label": "Pencil count",
            "min": 1,
            "max": 50,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "inverse144",
        "label": "Inverse table 144",
        "mode": "inverse144",
        "values": {},
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "table1",
        "label": "Table (i)",
        "mode": "table1",
        "values": {},
        "sliders": [],
        "origin": "source-derived illustrative"
      },
      {
        "id": "table2",
        "label": "Table (ii)",
        "mode": "table2",
        "values": {},
        "sliders": [],
        "origin": "source-derived illustrative"
      },
      {
        "id": "table3",
        "label": "Table (iii)",
        "mode": "table3",
        "values": {},
        "sliders": [],
        "origin": "source-derived illustrative"
      },
      {
        "id": "direct",
        "label": "y = 5x",
        "mode": "direct",
        "values": {
          "x": 3
        },
        "sliders": [
          {
            "key": "x",
            "label": "Positive x",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "extension"
      },
      {
        "id": "inverse",
        "label": "y = 60/x",
        "mode": "inverse",
        "values": {
          "x": 3
        },
        "sliders": [
          {
            "key": "x",
            "label": "Positive x",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "extension"
      },
      {
        "id": "neither",
        "label": "y = 2x + 3",
        "mode": "neither",
        "values": {
          "x": 3
        },
        "sliders": [
          {
            "key": "x",
            "label": "Positive x",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "extension"
      }
    ],
    "answer": "neither;direct;inverse",
    "question": "Classify y=2x+3, y=5x, y=60/x, in order."
  },
  {
    "id": "CH03-S16",
    "num": 16,
    "title": "Speed and Time – Fixed-Distance Journey",
    "idea": "Why does doubling speed halve travel time for the same distance?",
    "source": "63–64 Example 2; 68 Q12",
    "module": "CH03-L09",
    "steps": [
      "Set textbook model distance 90 km.",
      "Run 5,15,30,60 km/h presets.",
      "Predict how time changes when speed doubles.",
      "Check speed×time for every trial.",
      "Solve the 120 km car exercise."
    ],
    "guard": "Use model travel distances and constant speed, not actual road routes or travel recommendations; speed must be positive; no traffic or stops assumed.",
    "expected": "Times 18,6,3,1.5 h; product 90 km. At 120 km and 80 km/h, time 1.5 h.",
    "challenge": "At 90 km and 45 km/h, find 2 h.",
    "presets": [
      {
        "id": "5",
        "label": "Walk 5",
        "mode": "journey",
        "values": {
          "distance": 90,
          "speed": 5
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "15",
        "label": "Cycle 15",
        "mode": "journey",
        "values": {
          "distance": 90,
          "speed": 15
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "30",
        "label": "Motorcycle 30",
        "mode": "journey",
        "values": {
          "distance": 90,
          "speed": 30
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "60",
        "label": "Car 60",
        "mode": "journey",
        "values": {
          "distance": 90,
          "speed": 60
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "120",
        "label": "120 km exercise",
        "mode": "journey",
        "values": {
          "distance": 120,
          "speed": 80
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Custom journey",
        "mode": "journey",
        "values": {
          "distance": 90,
          "speed": 45
        },
        "sliders": [
          {
            "key": "distance",
            "label": "Distance",
            "min": 10,
            "max": 240,
            "step": 5,
            "unit": "km"
          },
          {
            "key": "speed",
            "label": "Speed",
            "min": 1,
            "max": 120,
            "step": 1,
            "unit": "km/h"
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "2",
    "question": "90 km at 45 km/h: enter hours."
  },
  {
    "id": "CH03-S17",
    "num": 17,
    "title": "Road Workers, Fence Painters and Factory Machines",
    "idea": "How do more identical workers or machines change completion time?",
    "source": "65 Example 3; 68 Q6,Q11",
    "module": "CH03-L10",
    "steps": [
      "Set 20 workers and 4 days.",
      "Predict days for 10 workers.",
      "Compare work completed at equal elapsed time.",
      "Solve 3 painters for 4 days with a fourth painter.",
      "Solve 42 machines for 63 days when target is 54 days."
    ],
    "guard": "Same individual productivity and hours, divisible workload, no coordination delay; machine counts integer, exact deadline calculations may require ceiling for minimum machines.",
    "expected": "80 worker-days gives 8 days; 12 worker-days gives 3 days; 2646 machine-days gives 49 machines.",
    "challenge": "For a 96 worker-day task with 8 workers, find 12 days.",
    "presets": [
      {
        "id": "road",
        "label": "Road workers",
        "mode": "road",
        "values": {
          "work": 80,
          "n": 10
        },
        "sliders": [
          {
            "key": "n",
            "label": "Workers",
            "min": 1,
            "max": 40,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "fence",
        "label": "Fence painters",
        "mode": "fence",
        "values": {
          "work": 12,
          "n": 4
        },
        "sliders": [
          {
            "key": "n",
            "label": "Painters",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "factory",
        "label": "Factory deadline",
        "mode": "factory",
        "values": {
          "work": 2646,
          "days": 54
        },
        "sliders": [
          {
            "key": "days",
            "label": "Deadline",
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "days"
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "96 worker-days",
        "mode": "road",
        "values": {
          "work": 96,
          "n": 8
        },
        "sliders": [
          {
            "key": "work",
            "label": "Workload",
            "min": 12,
            "max": 240,
            "step": 1,
            "unit": "worker-days"
          },
          {
            "key": "n",
            "label": "Workers",
            "min": 1,
            "max": 40,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "extension"
      }
    ],
    "answer": "12",
    "question": "96 worker-days with 8 workers: enter days."
  },
  {
    "id": "CH03-S18",
    "num": 18,
    "title": "Identical Pumps – Fill the Tank",
    "idea": "What changes if we add pumps, compared with adding tanks?",
    "source": "66 Example 4; 68 Q7",
    "module": "CH03-L10",
    "steps": [
      "Set 2 pumps filling one tank in 18 h.",
      "Add 2 pumps (total 4) and predict time.",
      "Observe fill rate.",
      "Switch to one pump filling two equal tanks in 6 h.",
      "Change to five tanks and classify relationship."
    ],
    "guard": "Positive equal constant flows, no leakage/overflow; same tank volume; in multiple-tank mode total work increases linearly and pump count is fixed.",
    "expected": "4 pumps need 9 h (inverse); same pump needs 15 h for 5 identical tanks (direct).",
    "challenge": "With 6 identical pumps, fill the original tank in 6 h.",
    "presets": [
      {
        "id": "fixed",
        "label": "2 + 2 pumps",
        "mode": "pumps",
        "values": {
          "n": 4
        },
        "sliders": [
          {
            "key": "n",
            "label": "Total pumps",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "tanks",
        "label": "More tanks",
        "mode": "tanks",
        "values": {
          "n": 5
        },
        "sliders": [
          {
            "key": "n",
            "label": "Identical tanks",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      }
    ],
    "answer": "6",
    "question": "6 identical pumps: enter hours for original tank."
  },
  {
    "id": "CH03-S19",
    "num": 19,
    "title": "Food and Water Provisions – Fixed Stock",
    "idea": "Why do supplies last fewer days when more people share them?",
    "source": "66 Example 5; 67 Q3",
    "module": "CH03-L10",
    "steps": [
      "Start with 80 students for 15 days.",
      "Add 20 students and estimate new duration.",
      "Run daily depletion.",
      "Switch to 20 families for 6 days.",
      "Add 10 families and state assumptions."
    ],
    "guard": "Assume equal constant consumption per person or family and no replenishment; family sizes may vary in reality; no personal consumption information collected.",
    "expected": "1200 student-days gives 12 days for 100 students; 120 family-days gives 4 days for 30 families.",
    "challenge": "For stock of 600 person-days and 75 people, find 8 days.",
    "presets": [
      {
        "id": "students",
        "label": "80 + 20 students",
        "mode": "students",
        "values": {
          "stock": 1200,
          "n": 100
        },
        "sliders": [
          {
            "key": "n",
            "label": "Students",
            "min": 1,
            "max": 200,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "families",
        "label": "20 + 10 families",
        "mode": "families",
        "values": {
          "stock": 120,
          "n": 30
        },
        "sliders": [
          {
            "key": "n",
            "label": "Families",
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "600 person-days",
        "mode": "students",
        "values": {
          "stock": 600,
          "n": 75
        },
        "sliders": [
          {
            "key": "stock",
            "label": "Stock",
            "min": 60,
            "max": 2400,
            "step": 10,
            "unit": "person-days"
          },
          {
            "key": "n",
            "label": "People",
            "min": 1,
            "max": 200,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "extension"
      }
    ],
    "answer": "8",
    "question": "600 person-days, 75 people: enter days."
  },
  {
    "id": "CH03-S20",
    "num": 20,
    "title": "Combined Work – Two Different Rates",
    "idea": "How do different individual work rates combine when two people or pumps work together?",
    "source": "66–67 Example 6; 68 Q10",
    "module": "CH03-L11",
    "steps": [
      "Set Ram 1 h and Shyam 1.5 h for one task.",
      "Compute each hourly fraction.",
      "Predict combined time before reveal.",
      "Animate work until one whole task completes.",
      "Repeat for pumps of 3 h and 2 h solo times."
    ],
    "guard": "Independent additive constant rates, both active from the start, fixed task size, no double counting, no negative/zero solo time; stop at exactly one task.",
    "expected": "Rates 1 and 2/3 work/h sum to 5/3; time 3/5 h=36 min. Pump rates 1/3 and 1/2 sum to 5/6 tank/h; time 6/5 h=72 min.",
    "challenge": "Solo times 4 h and 6 h: together 12/5 h = 2 h 24 min.",
    "presets": [
      {
        "id": "people",
        "label": "Ram and Shyam",
        "mode": "combinedPeople",
        "values": {
          "a": 1,
          "b": 1.5,
          "activeA": 1,
          "activeB": 1
        },
        "sliders": [
          {
            "key": "activeA",
            "label": "Ram active",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          },
          {
            "key": "activeB",
            "label": "Shyam active",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "pumps",
        "label": "Two pumps",
        "mode": "combinedPumps",
        "values": {
          "a": 3,
          "b": 2,
          "activeA": 1,
          "activeB": 1
        },
        "sliders": [
          {
            "key": "activeA",
            "label": "Pump A active",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          },
          {
            "key": "activeB",
            "label": "Pump B active",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "custom",
        "label": "Different rates",
        "mode": "combinedPeople",
        "values": {
          "a": 4,
          "b": 6,
          "activeA": 1,
          "activeB": 1
        },
        "sliders": [
          {
            "key": "a",
            "label": "Solo time A",
            "min": 0.5,
            "max": 12,
            "step": 0.5,
            "unit": "h"
          },
          {
            "key": "b",
            "label": "Solo time B",
            "min": 0.5,
            "max": 12,
            "step": 0.5,
            "unit": "h"
          },
          {
            "key": "activeA",
            "label": "A active",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          },
          {
            "key": "activeB",
            "label": "B active",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "custom"
      }
    ],
    "answer": "12/5",
    "question": "Solo times 4 and 6 hours: enter combined hours (fraction or decimal)."
  },
  {
    "id": "CH03-S21",
    "num": 21,
    "title": "Chair Rows and School Timetable – Fixed Total",
    "idea": "How does a fixed total connect number of groups and size of each group?",
    "source": "68 Q8–9",
    "module": "CH03-L12",
    "steps": [
      "Build 25 rows of 12 chairs.",
      "Count total chairs.",
      "Rearrange to 20 chairs per row.",
      "Switch to eight 45-minute periods.",
      "Repartition the unchanged time into nine periods."
    ],
    "guard": "Do not invent fractional chairs; allow explicit remainder mode; timetable excludes breaks unless included consistently.",
    "expected": "300 chairs become 15 rows of 20; 360 minutes become 9 periods of 40 min.",
    "challenge": "Test 16 chairs per row: 18 complete rows and 12 left over, so no equal full-row arrangement; 12 periods give 30 min each.",
    "presets": [
      {
        "id": "chairs",
        "label": "300 chairs",
        "mode": "chairs",
        "values": {
          "total": 300,
          "n": 20
        },
        "sliders": [
          {
            "key": "n",
            "label": "Chairs per row",
            "min": 1,
            "max": 30,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "original",
        "label": "25 rows of 12",
        "mode": "chairs",
        "values": {
          "total": 300,
          "n": 12
        },
        "sliders": [],
        "origin": "textbook-model"
      },
      {
        "id": "remainder",
        "label": "16 per row",
        "mode": "chairs",
        "values": {
          "total": 300,
          "n": 16
        },
        "sliders": [],
        "origin": "extension"
      },
      {
        "id": "periods",
        "label": "9 periods",
        "mode": "periods",
        "values": {
          "total": 360,
          "n": 9
        },
        "sliders": [
          {
            "key": "n",
            "label": "Periods",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": ""
          }
        ],
        "origin": "textbook-model"
      },
      {
        "id": "old",
        "label": "8 periods",
        "mode": "periods",
        "values": {
          "total": 360,
          "n": 8
        },
        "sliders": [],
        "origin": "textbook-model"
      }
    ],
    "answer": "18;12;30",
    "question": "16 chairs per row: enter full rows and leftover chairs; then minutes per period for 12 periods."
  }
];
export function getCase(activity,state){return activity.presets.find(p=>p.id===state?.preset)||activity.presets[0];}
export function getInitialState(activity,id){const p=getCase(activity,{preset:id});return {preset:p.id,values:{...p.values},progress:0};}
export function clampValue(c,raw){const n=Number(raw);if(!Number.isFinite(n))return c.min;return Math.min(c.max,Math.max(c.min,Number((c.min+Math.round((n-c.min)/c.step)*c.step).toFixed(8))));}
