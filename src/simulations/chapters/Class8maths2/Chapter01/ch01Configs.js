export const MODULES = [
  {
    "id": "CH01-L01",
    "title": "Fraction, Decimal and Percentage Foundations",
    "activities": [
      "CH01-S01",
      "CH01-S02"
    ]
  },
  {
    "id": "CH01-L02",
    "title": "Estimation and Number Line",
    "activities": [
      "CH01-S03",
      "CH01-S06"
    ]
  },
  {
    "id": "CH01-L03",
    "title": "Percentage of a Quantity and Mental Math",
    "activities": [
      "CH01-S04",
      "CH01-S05"
    ]
  },
  {
    "id": "CH01-L04",
    "title": "Part, Whole and Practical Allocation",
    "activities": [
      "CH01-S07",
      "CH01-S08"
    ]
  },
  {
    "id": "CH01-L05",
    "title": "Percentages Above 100%",
    "activities": [
      "CH01-S09"
    ]
  },
  {
    "id": "CH01-L06",
    "title": "Mixture and Label Composition",
    "activities": [
      "CH01-S10",
      "CH01-S12"
    ]
  },
  {
    "id": "CH01-L07",
    "title": "Fair Normalized Comparison",
    "activities": [
      "CH01-S11"
    ]
  },
  {
    "id": "CH01-L08",
    "title": "Percentage Change and Reverse Change",
    "activities": [
      "CH01-S13"
    ]
  },
  {
    "id": "CH01-L09",
    "title": "Shop, Profit, Loss and Discounts",
    "activities": [
      "CH01-S14",
      "CH01-S15",
      "CH01-S16"
    ]
  },
  {
    "id": "CH01-L10",
    "title": "Business Ledger and Tax",
    "activities": [
      "CH01-S17",
      "CH01-S18"
    ]
  },
  {
    "id": "CH01-L11",
    "title": "Interest and Compounding",
    "activities": [
      "CH01-S19",
      "CH01-S20"
    ]
  },
  {
    "id": "CH01-L12",
    "title": "Growth and Decline",
    "activities": [
      "CH01-S21",
      "CH01-S22"
    ]
  },
  {
    "id": "CH01-L13",
    "title": "Comparing Offers and Successive Changes",
    "activities": [
      "CH01-S23",
      "CH01-S24"
    ]
  },
  {
    "id": "CH01-L14",
    "title": "Changing Base and Nested Percentages",
    "activities": [
      "CH01-S25",
      "CH01-S26"
    ]
  },
  {
    "id": "CH01-L15",
    "title": "Area and Data Interpretation",
    "activities": [
      "CH01-S27",
      "CH01-S28"
    ]
  },
  {
    "id": "CH01-L16",
    "title": "Peaceful Knights (extension)",
    "activities": [
      "CH01-S29"
    ]
  }
];
export const ACTIVITIES = [
  {
    "equation": "Part ÷ whole × 100",
    "challenge": "Convert 9/20 to percent and decimal.",
    "answer": [
      45,
      0.45
    ],
    "solution": "9 ÷ 20 = 0.45; 0.45 × 100 = 45%.",
    "cases": [
      {
        "label": "3/4",
        "mode": "fraction",
        "sliders": [
          {
            "key": "a",
            "label": "Part",
            "defaultValue": 3,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Whole",
            "defaultValue": 4,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Shade 25 cells",
        "mode": "fraction",
        "sliders": [
          {
            "key": "a",
            "label": "Part",
            "defaultValue": 25,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Whole",
            "defaultValue": 100,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "24%",
        "mode": "percent",
        "sliders": [
          {
            "key": "a",
            "label": "Percentage",
            "defaultValue": 24,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Decimal input",
        "mode": "decimal",
        "sliders": [
          {
            "key": "a",
            "label": "Decimal",
            "defaultValue": 0.75,
            "min": 0,
            "max": 1,
            "step": 0.01,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      },
      {
        "label": "1/3",
        "mode": "fraction",
        "sliders": [
          {
            "key": "a",
            "label": "Part",
            "defaultValue": 1,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Whole",
            "defaultValue": 3,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p5"
      },
      {
        "label": "9/20",
        "mode": "fraction",
        "sliders": [
          {
            "key": "a",
            "label": "Part",
            "defaultValue": 9,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Whole",
            "defaultValue": 20,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p6"
      }
    ],
    "id": "CH01-S01",
    "num": 1,
    "title": "Percentage Grid: Fraction, Decimal, Percent",
    "idea": "How can the same amount be a fraction, decimal and percentage?",
    "source": "1–3, 8, 12",
    "guard": "Denominator nonzero; partial cells or repeating-decimal labels for noninteger percentages."
  },
  {
    "equation": "Part ÷ total × 100",
    "challenge": "120 mL mixture, 40% red: red mL?",
    "answer": [
      48
    ],
    "solution": "120 × 0.4 = 48 mL.",
    "cases": [
      {
        "label": "Paint 3:1",
        "mode": "paint",
        "sliders": [
          {
            "key": "a",
            "label": "Red parts",
            "defaultValue": 3,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Yellow parts",
            "defaultValue": 1,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "total",
            "label": "Batch mL",
            "defaultValue": 60,
            "min": 1,
            "max": 240,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Double parts",
        "mode": "paint",
        "sliders": [
          {
            "key": "a",
            "label": "Red parts",
            "defaultValue": 6,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Yellow parts",
            "defaultValue": 2,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "total",
            "label": "Batch mL",
            "defaultValue": 120,
            "min": 1,
            "max": 240,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Marbles",
        "mode": "tokens",
        "sliders": [
          {
            "key": "a",
            "label": "White",
            "defaultValue": 15,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Total",
            "defaultValue": 25,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Walkers",
        "mode": "tokens",
        "sliders": [
          {
            "key": "a",
            "label": "Walkers",
            "defaultValue": 15,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Total",
            "defaultValue": 80,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      }
    ],
    "id": "CH01-S02",
    "num": 2,
    "title": "Paint Mixing and Marble Counter",
    "idea": "Why do equivalent fractions keep the same share even when the total changes?",
    "source": "1–4; 13 Q3",
    "guard": "Paint color illustrative; discrete counts integers; positive total."
  },
  {
    "equation": "Position ÷ length × 100",
    "challenge": "Mark 28.9% and 173% (enter both percentages).",
    "answer": [
      28.9,
      173
    ],
    "solution": "28.9% = 0.289 of a whole; 173% = 1.73 wholes.",
    "cases": [
      {
        "label": "Race",
        "mode": "race",
        "sliders": [
          {
            "key": "a",
            "label": "Runner position",
            "defaultValue": 38,
            "min": 0,
            "max": 100,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Track length",
            "defaultValue": 100,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Extended line",
        "mode": "line",
        "sliders": [
          {
            "key": "a",
            "label": "First marker",
            "defaultValue": 28.9,
            "min": 0,
            "max": 400,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Second marker",
            "defaultValue": 173,
            "min": 0,
            "max": 400,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      }
    ],
    "id": "CH01-S03",
    "num": 3,
    "title": "Race Progress and Fraction Number Line",
    "idea": "How can position show the percentage of a whole?",
    "source": "4 Q4–5; 12",
    "guard": "Race mode limited to track; extended number-line mode separate; source diagram positions approximate."
  },
  {
    "equation": "Sugar = mass × rate / 100",
    "challenge": "Mass of 25% biscuits containing 35 g sugar?",
    "answer": [
      140
    ],
    "solution": "35 ÷ 0.25 = 140 g.",
    "cases": [
      {
        "label": "Equal portions",
        "mode": "compare",
        "sliders": [
          {
            "key": "a",
            "label": "A mass (g)",
            "defaultValue": 100,
            "min": 0,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "A sugar",
            "defaultValue": 25,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "B mass (g)",
            "defaultValue": 100,
            "min": 0,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "B sugar",
            "defaultValue": 35,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Textbook portions",
        "mode": "compare",
        "sliders": [
          {
            "key": "a",
            "label": "A mass (g)",
            "defaultValue": 120,
            "min": 0,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "A sugar",
            "defaultValue": 25,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "B mass (g)",
            "defaultValue": 95,
            "min": 0,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "B sugar",
            "defaultValue": 35,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Larger A",
        "mode": "compare",
        "sliders": [
          {
            "key": "a",
            "label": "A mass (g)",
            "defaultValue": 160,
            "min": 0,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "A sugar",
            "defaultValue": 25,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "B mass (g)",
            "defaultValue": 95,
            "min": 0,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "B sugar",
            "defaultValue": 35,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S04",
    "num": 4,
    "title": "Biscuit Sugar – Percentage vs Amount",
    "idea": "Does a greater percentage always mean a greater amount?",
    "source": "6; 13 Q4",
    "guard": "Compare absolute grams only after applying each base; no dietary advice."
  },
  {
    "equation": "Add parts of the same whole",
    "challenge": "15% of 287?",
    "answer": [
      43.05
    ],
    "solution": "10% = 28.7; 5% = 14.35; sum = 43.05.",
    "cases": [
      {
        "label": "Build 25%",
        "mode": "mental",
        "sliders": [
          {
            "key": "a",
            "label": "Whole",
            "defaultValue": 80,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First strip",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second strip",
            "defaultValue": 5,
            "min": -100,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "90%",
        "mode": "mental",
        "sliders": [
          {
            "key": "a",
            "label": "Whole",
            "defaultValue": 80,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First strip",
            "defaultValue": 100,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second strip",
            "defaultValue": -10,
            "min": -100,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "15% of 287",
        "mode": "mental",
        "sliders": [
          {
            "key": "a",
            "label": "Whole",
            "defaultValue": 287,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First strip",
            "defaultValue": 10,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second strip",
            "defaultValue": 5,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Hours in a day",
        "mode": "mental",
        "sliders": [
          {
            "key": "a",
            "label": "Hours",
            "defaultValue": 24,
            "min": 1,
            "max": 168,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First strip",
            "defaultValue": 10,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second strip",
            "defaultValue": 0,
            "min": -100,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      },
      {
        "label": "Hours in a week",
        "mode": "mental",
        "sliders": [
          {
            "key": "a",
            "label": "Hours",
            "defaultValue": 168,
            "min": 1,
            "max": 168,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First strip",
            "defaultValue": 1,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second strip",
            "defaultValue": 0,
            "min": -100,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p5"
      }
    ],
    "id": "CH01-S05",
    "num": 5,
    "title": "Mental Percentage Building Blocks",
    "idea": "How can 10%, 5%, 25% and 50% help find harder percentages?",
    "source": "7–8; 13 Q5,7",
    "guard": "Only add percentages of the same base; convert time units first."
  },
  {
    "equation": "Error = |estimate − actual|",
    "challenge": "Estimate 7/13 as a percent (within 2 percentage points).",
    "answer": [
      53.84615384615385
    ],
    "solution": "7/13 is slightly above 1/2; ≈53.846%.",
    "cases": [
      {
        "label": "Estimation round",
        "mode": "estimate",
        "sliders": [
          {
            "key": "a",
            "label": "Numerator",
            "defaultValue": 2,
            "min": 1,
            "max": 99,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Denominator",
            "defaultValue": 9,
            "min": 2,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Estimate",
            "defaultValue": 25,
            "min": 0,
            "max": 100,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      }
    ],
    "id": "CH01-S06",
    "num": 6,
    "title": "How Close Can You Get? Estimation Game",
    "idea": "Can you estimate a fraction as a percentage before calculating?",
    "source": "8–9 Activity",
    "guard": "Timer optional; rank accuracy not speed; no personal information required."
  },
  {
    "equation": "Whole = part ÷ (rate/100)",
    "challenge": "40 is 80% of what?",
    "answer": [
      50
    ],
    "solution": "40 ÷ 0.8 = 50.",
    "cases": [
      {
        "label": "Journey (km)",
        "mode": "whole",
        "sliders": [
          {
            "key": "a",
            "label": "Known km",
            "defaultValue": 92,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Completed",
            "defaultValue": 40,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Plantation (days)",
        "mode": "whole",
        "sliders": [
          {
            "key": "a",
            "label": "Known days",
            "defaultValue": 18,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Completed",
            "defaultValue": 20,
            "min": 1,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Find part",
        "mode": "part",
        "sliders": [
          {
            "key": "a",
            "label": "Whole",
            "defaultValue": 50,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Rate",
            "defaultValue": 80,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S07",
    "num": 7,
    "title": "Missing Whole – Journey and Bar Model",
    "idea": "How do we find a total or remaining part from a known percentage?",
    "source": "9–10; 12–14 Q1,6,9",
    "guard": "Nonzero rate for reverse calculation; distance is source premise, not route data; constant work rate explicit."
  },
  {
    "equation": "Required part = whole × rate / 100",
    "challenge": "At least 85% of 70 marks, whole marks?",
    "answer": [
      60
    ],
    "solution": "59.5 marks, so at least 60 whole marks.",
    "cases": [
      {
        "label": "Exam",
        "mode": "marks",
        "sliders": [
          {
            "key": "a",
            "label": "Total marks",
            "defaultValue": 75,
            "min": 1,
            "max": 200,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Threshold",
            "defaultValue": 80,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Whole marks",
        "mode": "marks",
        "sliders": [
          {
            "key": "a",
            "label": "Total marks",
            "defaultValue": 70,
            "min": 1,
            "max": 200,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Threshold",
            "defaultValue": 85,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Training",
        "mode": "training",
        "sliders": [
          {
            "key": "a",
            "label": "Minutes",
            "defaultValue": 90,
            "min": 1,
            "max": 240,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Warm-up",
            "defaultValue": 10,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Main activity",
            "defaultValue": 80,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S08",
    "num": 8,
    "title": "Marks and Training Planner",
    "idea": "How do percentages determine a required mark or time allocation?",
    "source": "8–9; 14 Q10",
    "guard": "Ceiling only when integer marks required; keep fractional duration exact."
  },
  {
    "equation": "Achieved ÷ target × 100",
    "challenge": "305% of ₹5000?",
    "answer": [
      15250
    ],
    "solution": "5000 × 3.05 = ₹15,250.",
    "cases": [
      {
        "label": "₹2000",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved",
            "defaultValue": 2000,
            "min": 0,
            "max": 30000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "₹3500",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved",
            "defaultValue": 3500,
            "min": 0,
            "max": 30000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "₹5000",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved",
            "defaultValue": 5000,
            "min": 0,
            "max": 30000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "₹6000",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved",
            "defaultValue": 6000,
            "min": 0,
            "max": 30000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      },
      {
        "label": "₹7800",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved",
            "defaultValue": 7800,
            "min": 0,
            "max": 30000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p5"
      },
      {
        "label": "₹9550",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved",
            "defaultValue": 9550,
            "min": 0,
            "max": 30000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p6"
      },
      {
        "label": "Reverse 150%",
        "mode": "salesReverse",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved rate",
            "defaultValue": 150,
            "min": 0,
            "max": 400,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p7"
      },
      {
        "label": "Reverse 210%",
        "mode": "salesReverse",
        "sliders": [
          {
            "key": "a",
            "label": "Target",
            "defaultValue": 5000,
            "min": 1,
            "max": 20000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Achieved rate",
            "defaultValue": 210,
            "min": 0,
            "max": 400,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p8"
      },
      {
        "label": "Harvest kg",
        "mode": "sales",
        "sliders": [
          {
            "key": "a",
            "label": "Initial kg",
            "defaultValue": 260,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "New kg",
            "defaultValue": 650,
            "min": 0,
            "max": 5000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p9"
      }
    ],
    "id": "CH01-S09",
    "num": 9,
    "title": "Sales Target – Beyond 100%",
    "idea": "What does 120% or 250% of a target mean?",
    "source": "10–12; 28 Q1",
    "guard": "Do not clamp above 100%; distinguish percent of from percentage increase."
  },
  {
    "equation": "Ingredient = total × ratio share",
    "challenge": "750 g halwa: three amounts in grams?",
    "answer": [
      300,
      300,
      150
    ],
    "solution": "750 × (0.4, 0.4, 0.2) = 300, 300, 150 g.",
    "cases": [
      {
        "label": "Kanji mL",
        "mode": "recipe",
        "sliders": [
          {
            "key": "a",
            "label": "Millet parts",
            "defaultValue": 2,
            "min": 0,
            "max": 20,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Water parts",
            "defaultValue": 7,
            "min": 0,
            "max": 20,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Other parts",
            "defaultValue": 0,
            "min": 0,
            "max": 20,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "total",
            "label": "Total mL",
            "defaultValue": 500,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Halwa kg",
        "mode": "recipe",
        "sliders": [
          {
            "key": "a",
            "label": "First parts",
            "defaultValue": 40,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Second parts",
            "defaultValue": 40,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Third parts",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "total",
            "label": "Total kg",
            "defaultValue": 2,
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Halwa g",
        "mode": "recipe",
        "sliders": [
          {
            "key": "a",
            "label": "First parts",
            "defaultValue": 40,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Second parts",
            "defaultValue": 40,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Third parts",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "total",
            "label": "Total g",
            "defaultValue": 750,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S10",
    "num": 10,
    "title": "Millet Kanji and Halwa Recipe Lab",
    "idea": "How do parts in a ratio become percentages and ingredient quantities?",
    "source": "9; 14 Q12",
    "guard": "Additive-volume teaching model only; keep exact fractions internally."
  },
  {
    "equation": "Normalize each group to 100%",
    "challenge": "18/20 and 44/50: percentages?",
    "answer": [
      90,
      88
    ],
    "solution": "18/20 = 90%; 44/50 = 88%.",
    "cases": [
      {
        "label": "Exam scores",
        "mode": "fair",
        "sliders": [
          {
            "key": "a",
            "label": "A earned",
            "defaultValue": 42,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "A total",
            "defaultValue": 50,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "B earned",
            "defaultValue": 70,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "B total",
            "defaultValue": 80,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Votes",
        "mode": "fair",
        "sliders": [
          {
            "key": "a",
            "label": "Votes A",
            "defaultValue": 500,
            "min": 0,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Total A",
            "defaultValue": 1600,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Votes B",
            "defaultValue": 400,
            "min": 0,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Total B",
            "defaultValue": 1600,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Challenge scores",
        "mode": "fair",
        "sliders": [
          {
            "key": "a",
            "label": "A earned",
            "defaultValue": 18,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "A total",
            "defaultValue": 20,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "B earned",
            "defaultValue": 44,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "B total",
            "defaultValue": 50,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Population premise",
        "mode": "fair",
        "sliders": [
          {
            "key": "a",
            "label": "USA (million)",
            "defaultValue": 347,
            "min": 0,
            "max": 8200,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "World (million)",
            "defaultValue": 8200,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "India (million)",
            "defaultValue": 1460,
            "min": 0,
            "max": 8200,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "World (million)",
            "defaultValue": 8200,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      }
    ],
    "id": "CH01-S11",
    "num": 11,
    "title": "Fair Comparison – Exam Scores and Votes",
    "idea": "Why is a common denominator useful for fair comparison?",
    "source": "14–15; 20 Q4; 28 Q2",
    "guard": "Compare within defined groups; use fictional/source data, not current election or population statistics."
  },
  {
    "equation": "Ingredient mass ÷ packet mass × 100",
    "challenge": "Create two 100% labels; enter their total percentages.",
    "answer": [
      100,
      100
    ],
    "solution": "All ingredient shares must sum to 100% for each complete label.",
    "cases": [
      {
        "label": "DEF / Zacni",
        "mode": "labels",
        "sliders": [
          {
            "key": "a",
            "label": "DEF total g",
            "defaultValue": 150,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Zacni total g",
            "defaultValue": 400,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "DEF badam g",
            "defaultValue": 99,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Zacni badam g",
            "defaultValue": 272,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "65 g chips",
        "mode": "chips",
        "sliders": [
          {
            "key": "a",
            "label": "Packet g",
            "defaultValue": 65,
            "min": 1,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Potato",
            "defaultValue": 70,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Oil",
            "defaultValue": 24,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Salt",
            "defaultValue": 3,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      }
    ],
    "id": "CH01-S12",
    "num": 12,
    "title": "Know Your Contents – Food Label Explorer",
    "idea": "Which packet has a higher ingredient proportion?",
    "source": "15 image and 29 Q12 image",
    "guard": "Use source label data only; no food safety judgments; flag inconsistent totals."
  },
  {
    "equation": "Change = (new − original) / original",
    "challenge": "80 to 100: percentage increase?",
    "answer": [
      25
    ],
    "solution": "20 ÷ 80 × 100 = 25%.",
    "cases": [
      {
        "label": "₹30 → ₹42",
        "mode": "change",
        "sliders": [
          {
            "key": "a",
            "label": "Original",
            "defaultValue": 30,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "New",
            "defaultValue": 42,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "160 → 100",
        "mode": "change",
        "sliders": [
          {
            "key": "a",
            "label": "Original",
            "defaultValue": 160,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "New",
            "defaultValue": 100,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "165% of original",
        "mode": "change",
        "sliders": [
          {
            "key": "a",
            "label": "Original",
            "defaultValue": 100,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "New",
            "defaultValue": 165,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Reverse change",
        "mode": "reverseChange",
        "sliders": [
          {
            "key": "a",
            "label": "New amount",
            "defaultValue": 90,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Signed change",
            "defaultValue": 20,
            "min": -99,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      }
    ],
    "id": "CH01-S13",
    "num": 13,
    "title": "Before and After – Percentage Change",
    "idea": "Why is the original amount the reference for change?",
    "source": "15–16; 19 Q5; 20 Q5–6,8–9",
    "guard": "Base positive; signed change vs magnitude labeled; no current inflation claims."
  },
  {
    "equation": "Profit rate = (SP − CP) / CP",
    "challenge": "Notebook costs ₹36; 20% profit: SP?",
    "answer": [
      43.2
    ],
    "solution": "36 × 1.20 = ₹43.20.",
    "cases": [
      {
        "label": "Sweater chain",
        "mode": "chain",
        "sliders": [
          {
            "key": "a",
            "label": "Manufacturer CP",
            "defaultValue": 230,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Manufacturer SP",
            "defaultValue": 253,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Wholesaler SP",
            "defaultValue": 300,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Retailer SP",
            "defaultValue": 430,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "total",
            "label": "Marked price",
            "defaultValue": 480,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Notebook",
        "mode": "profit",
        "sliders": [
          {
            "key": "a",
            "label": "Cost",
            "defaultValue": 36,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Profit",
            "defaultValue": 20,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      }
    ],
    "id": "CH01-S14",
    "num": 14,
    "title": "Sweater Supply Chain – Profit and Loss",
    "idea": "What are cost price, marked price and selling price at each step?",
    "source": "16–17 diagram; 19 Q1–2",
    "guard": "Same transaction SP becomes next actor CP; markup denominator CP."
  },
  {
    "equation": "Find each cost before combining",
    "challenge": "Two ₹90 sales at +20%, −20%: total cost and loss?",
    "answer": [
      187.5,
      7.5
    ],
    "solution": "90/1.2 + 90/0.8 = 187.50; loss = 7.50.",
    "cases": [
      {
        "label": "Rice",
        "mode": "loss",
        "sliders": [
          {
            "key": "a",
            "label": "Cost",
            "defaultValue": 350,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Sale",
            "defaultValue": 300,
            "min": 0,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Vase",
        "mode": "profit",
        "sliders": [
          {
            "key": "a",
            "label": "Cost",
            "defaultValue": 2650,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Signed profit",
            "defaultValue": -18,
            "min": -100,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Reverse loss",
        "mode": "reverseChange",
        "sliders": [
          {
            "key": "a",
            "label": "Sale",
            "defaultValue": 80,
            "min": 0,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Signed profit",
            "defaultValue": -12,
            "min": -99,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Two buffalo sales",
        "mode": "twoSales",
        "sliders": [
          {
            "key": "a",
            "label": "Each sale",
            "defaultValue": 80000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First profit",
            "defaultValue": 5,
            "min": -99,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second profit",
            "defaultValue": -10,
            "min": -99,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      },
      {
        "label": "Two ₹90 sales",
        "mode": "twoSales",
        "sliders": [
          {
            "key": "a",
            "label": "Each sale",
            "defaultValue": 90,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First profit",
            "defaultValue": 20,
            "min": -99,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second profit",
            "defaultValue": -20,
            "min": -99,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p5"
      }
    ],
    "id": "CH01-S15",
    "num": 15,
    "title": "Loss, Reverse Cost and Two-Sale Trap",
    "idea": "Can equal selling prices hide an overall loss?",
    "source": "17–18; 20 Q7",
    "guard": "Compute each original cost before aggregation; avoid averaging percentages; no rounding intermediate prices."
  },
  {
    "equation": "Sale = marked price × (1 − discount)",
    "challenge": "₹720 after 20% off: marked price?",
    "answer": [
      900
    ],
    "solution": "720 ÷ 0.8 = ₹900.",
    "cases": [
      {
        "label": "Cooker",
        "mode": "discount",
        "sliders": [
          {
            "key": "a",
            "label": "Marked price",
            "defaultValue": 1800,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Discount",
            "defaultValue": 35,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Cost price",
            "defaultValue": 900,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Shirt",
        "mode": "discount",
        "sliders": [
          {
            "key": "a",
            "label": "Marked price",
            "defaultValue": 300,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Discount",
            "defaultValue": 25,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Cost price",
            "defaultValue": 200,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Car reverse",
        "mode": "reverseDiscount",
        "sliders": [
          {
            "key": "a",
            "label": "Paid",
            "defaultValue": 440000,
            "min": 0,
            "max": 1000000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Discount",
            "defaultValue": 15,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Reverse ₹720",
        "mode": "reverseDiscount",
        "sliders": [
          {
            "key": "a",
            "label": "Paid",
            "defaultValue": 720,
            "min": 0,
            "max": 1000000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Discount",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      }
    ],
    "id": "CH01-S16",
    "num": 16,
    "title": "Discount and Reverse Marked Price Shop",
    "idea": "How do discounts change the amount a customer pays?",
    "source": "18–20",
    "guard": "Discount base is MP; profit base CP; inverse undefined at 100% discount."
  },
  {
    "equation": "Gross = revenue − goods; net = gross − expenses",
    "challenge": "₹2.5 crore revenue, 25% net margin: total expenses in crore?",
    "answer": [
      1.875
    ],
    "solution": "2.5 × 0.75 = 1.875 crore.",
    "cases": [
      {
        "label": "Ledger A",
        "mode": "ledger",
        "sliders": [
          {
            "key": "a",
            "label": "Revenue",
            "defaultValue": 80000,
            "min": 1,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Goods cost",
            "defaultValue": 48000,
            "min": 1,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Expenses",
            "defaultValue": 8000,
            "min": 0,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Ledger B",
        "mode": "ledger",
        "sliders": [
          {
            "key": "a",
            "label": "Revenue",
            "defaultValue": 150000,
            "min": 1,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Goods cost",
            "defaultValue": 100000,
            "min": 1,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Expenses",
            "defaultValue": 5000,
            "min": 0,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Bag markup",
        "mode": "ledger",
        "sliders": [
          {
            "key": "a",
            "label": "Revenue",
            "defaultValue": 750,
            "min": 1,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Goods cost",
            "defaultValue": 500,
            "min": 1,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Expenses",
            "defaultValue": 0,
            "min": 0,
            "max": 200000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S17",
    "num": 17,
    "title": "Gross Profit vs Net Profit Dashboard",
    "idea": "Why can the same profit be different percentages of cost and revenue?",
    "source": "18–19; 19 Q3",
    "guard": "Explicitly name gross/net and denominator; do not equate markup and margin."
  },
  {
    "equation": "Total = subtotal + tax on subtotal",
    "challenge": "₹1000 subtotal, 5% tax: total?",
    "answer": [
      1050
    ],
    "solution": "1000 + 50 = ₹1050.",
    "cases": [
      {
        "label": "3 bulbs",
        "mode": "tax",
        "sliders": [
          {
            "key": "a",
            "label": "Quantity",
            "defaultValue": 3,
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Unit price",
            "defaultValue": 150,
            "min": 0,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Tax 1",
            "defaultValue": 9,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Tax 2",
            "defaultValue": 9,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Phone",
        "mode": "tax",
        "sliders": [
          {
            "key": "a",
            "label": "Quantity",
            "defaultValue": 1,
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Unit price",
            "defaultValue": 8250,
            "min": 0,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Tax 1",
            "defaultValue": 18,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Tax 2",
            "defaultValue": 0,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "5% example",
        "mode": "tax",
        "sliders": [
          {
            "key": "a",
            "label": "Quantity",
            "defaultValue": 1,
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Unit price",
            "defaultValue": 1000,
            "min": 0,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Tax 1",
            "defaultValue": 5,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Tax 2",
            "defaultValue": 0,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S18",
    "num": 18,
    "title": "GST Receipt Builder",
    "idea": "How do tax percentages affect a bill total?",
    "source": "19 bill image; 28 Q3",
    "guard": "Example rates only; no claim about applicable GST rates; both source tax lines same base."
  },
  {
    "equation": "Simple P(1+nr); compound P(1+r)ⁿ",
    "challenge": "₹20000, 10%, 2 years: simple total, compound total?",
    "answer": [
      24000,
      24200
    ],
    "solution": "Simple 20000×1.2; compound 20000×1.1².",
    "cases": [
      {
        "label": "Fixed deposit",
        "mode": "interest",
        "sliders": [
          {
            "key": "a",
            "label": "Principal",
            "defaultValue": 6000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Annual rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Compound rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 3,
            "min": 0,
            "max": 15,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Doubling",
        "mode": "interest",
        "sliders": [
          {
            "key": "a",
            "label": "Principal",
            "defaultValue": 1000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Annual rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Compound rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 8,
            "min": 0,
            "max": 15,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "₹20000",
        "mode": "interest",
        "sliders": [
          {
            "key": "a",
            "label": "Principal",
            "defaultValue": 20000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Annual rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Compound rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 2,
            "min": 0,
            "max": 15,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S19",
    "num": 19,
    "title": "Fixed Deposit – With and Without Compounding",
    "idea": "Why does interest grow when it is added back?",
    "source": "20–24 Examples 7–9",
    "guard": "No investment advice; fixed annual model, no fees/taxes; simple interest payout not bank balance."
  },
  {
    "equation": "Interest = final total − principal",
    "challenge": "₹1000, 5%, 2 years: simple and compound interest?",
    "answer": [
      100,
      102.5
    ],
    "solution": "1000×0.05×2 = 100; 1000×(1.05²−1)=102.50.",
    "cases": [
      {
        "label": "₹50000 at 7%",
        "mode": "interestOnly",
        "sliders": [
          {
            "key": "a",
            "label": "Principal",
            "defaultValue": 50000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Simple rate",
            "defaultValue": 7,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Compound rate",
            "defaultValue": 7,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 3,
            "min": 0,
            "max": 15,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Loan comparison",
        "mode": "interestOnly",
        "sliders": [
          {
            "key": "a",
            "label": "Principal",
            "defaultValue": 12500,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Simple rate",
            "defaultValue": 12,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Compound rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 3,
            "min": 0,
            "max": 15,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "5% example",
        "mode": "interestOnly",
        "sliders": [
          {
            "key": "a",
            "label": "Principal",
            "defaultValue": 1000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Simple rate",
            "defaultValue": 5,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Compound rate",
            "defaultValue": 5,
            "min": 0,
            "max": 30,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 2,
            "min": 0,
            "max": 15,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S20",
    "num": 20,
    "title": "Interest and Loan Comparison",
    "idea": "Can a higher simple interest rate cost more than a lower compounded rate?",
    "source": "24 Q4–6",
    "guard": "Simplified single-settlement loan, not EMI or product advice; rates decimal internally."
  },
  {
    "equation": "Repeated growth = P(1+r)ⁿ",
    "challenge": "1000 growing 10% twice?",
    "answer": [
      1210
    ],
    "solution": "1000×1.1² = 1210.",
    "cases": [
      {
        "label": "City",
        "mode": "growth",
        "sliders": [
          {
            "key": "a",
            "label": "Initial population",
            "defaultValue": 15000000,
            "min": 1,
            "max": 20000000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Rate per year",
            "defaultValue": 3,
            "min": 0,
            "max": 30,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Years",
            "defaultValue": 3,
            "min": 0,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Bacteria model",
        "mode": "growth",
        "sliders": [
          {
            "key": "a",
            "label": "Initial count",
            "defaultValue": 506000,
            "min": 1,
            "max": 1000000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Rate per hour",
            "defaultValue": 2.5,
            "min": 0,
            "max": 30,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Hours",
            "defaultValue": 2,
            "min": 0,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "1000 growth",
        "mode": "growth",
        "sliders": [
          {
            "key": "a",
            "label": "Initial count",
            "defaultValue": 1000,
            "min": 1,
            "max": 1000000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Rate",
            "defaultValue": 10,
            "min": 0,
            "max": 30,
            "step": 0.1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Periods",
            "defaultValue": 2,
            "min": 0,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S21",
    "num": 21,
    "title": "Population and Bacteria Growth Lab",
    "idea": "What makes repeated percentage growth different from adding a constant?",
    "source": "24 Q7–9",
    "guard": "Hypothetical deterministic model, not scientific forecast; no organism culture instructions; counts approximate."
  },
  {
    "equation": "Repeated decline = P(1−r)ⁿ",
    "challenge": "₹1000 after two 20% decreases?",
    "answer": [
      640
    ],
    "solution": "1000×0.8² = ₹640.",
    "cases": [
      {
        "label": "TV",
        "mode": "decline",
        "sliders": [
          {
            "key": "a",
            "label": "Initial ₹",
            "defaultValue": 21000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Decline",
            "defaultValue": 5,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Periods",
            "defaultValue": 1,
            "min": 0,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Village",
        "mode": "decline",
        "sliders": [
          {
            "key": "a",
            "label": "Initial population",
            "defaultValue": 1250,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Decline",
            "defaultValue": 10,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Decades",
            "defaultValue": 3,
            "min": 0,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "₹1000 decline",
        "mode": "decline",
        "sliders": [
          {
            "key": "a",
            "label": "Initial ₹",
            "defaultValue": 1000,
            "min": 1,
            "max": 100000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Decline",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Periods",
            "defaultValue": 2,
            "min": 0,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S22",
    "num": 22,
    "title": "Depreciation and Declining Population",
    "idea": "Why does repeated 10% decline remove smaller amounts each period?",
    "source": "24–25 Examples 10–11",
    "guard": "0–100% decrease; nonnegative values; source approximate population not actual forecast."
  },
  {
    "equation": "Compare absolute savings on the same basket",
    "challenge": "Crossover basket at 20% vs ₹50; four items buy-one-get-one at ₹100: total?",
    "answer": [
      250,
      200
    ],
    "solution": "50/0.2=250; two complete bundles cost ₹200.",
    "cases": [
      {
        "label": "Cash returns",
        "mode": "returns",
        "sliders": [
          {
            "key": "a",
            "label": "A initial",
            "defaultValue": 100,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "A return",
            "defaultValue": 300,
            "min": 0,
            "max": 3000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "B initial",
            "defaultValue": 1000,
            "min": 1,
            "max": 2000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "B return",
            "defaultValue": 1500,
            "min": 0,
            "max": 3000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Basket ₹180",
        "mode": "offers",
        "sliders": [
          {
            "key": "a",
            "label": "Basket",
            "defaultValue": 180,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Percent off",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Flat off",
            "defaultValue": 50,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Basket ₹225",
        "mode": "offers",
        "sliders": [
          {
            "key": "a",
            "label": "Basket",
            "defaultValue": 225,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Percent off",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Flat off",
            "defaultValue": 50,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Basket ₹300",
        "mode": "offers",
        "sliders": [
          {
            "key": "a",
            "label": "Basket",
            "defaultValue": 300,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Percent off",
            "defaultValue": 20,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Flat off",
            "defaultValue": 50,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      },
      {
        "label": "Bundles",
        "mode": "bundles",
        "sliders": [
          {
            "key": "a",
            "label": "Unit price",
            "defaultValue": 100,
            "min": 0,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Buy count",
            "defaultValue": 1,
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Free count",
            "defaultValue": 1,
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p5"
      }
    ],
    "id": "CH01-S23",
    "num": 23,
    "title": "Would You Rather? Cash vs Percent Deals",
    "idea": "Is the bigger percentage gain or discount always the better choice?",
    "source": "25–26; 29 Q13",
    "guard": "Clearly define objective and complete bundles; no real offers or gambling; threshold >₹150."
  },
  {
    "equation": "Final = initial × each successive factor",
    "challenge": "35% markup then 30% discount: loss percent?",
    "answer": [
      5.5
    ],
    "solution": "1.35×0.70=0.945; loss 5.5%.",
    "cases": [
      {
        "label": "30% then 20% off",
        "mode": "successive",
        "sliders": [
          {
            "key": "a",
            "label": "Initial",
            "defaultValue": 200,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First change",
            "defaultValue": -30,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second change",
            "defaultValue": -20,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Third change",
            "defaultValue": 0,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Markup then discount",
        "mode": "successive",
        "sliders": [
          {
            "key": "a",
            "label": "Initial",
            "defaultValue": 100,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First change",
            "defaultValue": 50,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second change",
            "defaultValue": -50,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Third change",
            "defaultValue": 0,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Three changes",
        "mode": "successive",
        "sliders": [
          {
            "key": "a",
            "label": "Initial",
            "defaultValue": 100,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "First change",
            "defaultValue": 5,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Second change",
            "defaultValue": -2,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Third change",
            "defaultValue": -3,
            "min": -100,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      },
      {
        "label": "Break even",
        "mode": "breakEven",
        "sliders": [
          {
            "key": "a",
            "label": "Initial",
            "defaultValue": 100,
            "min": 1,
            "max": 10000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Markup",
            "defaultValue": 50,
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p4"
      }
    ],
    "id": "CH01-S24",
    "num": 24,
    "title": "Successive Changes and Break-even Simulator",
    "idea": "Why do two percentage changes not simply add or cancel?",
    "source": "26–27; 28 Q4–5; 29 Q10",
    "guard": "Every stage uses previous value; reverse change requires reciprocal multiplier."
  },
  {
    "equation": "Update numerator and denominator together",
    "challenge": "One unselected: minimum total for 95% selected?",
    "answer": [
      20
    ],
    "solution": "(T−1)/T = 0.95, so T=20.",
    "cases": [
      {
        "label": "Fodder",
        "mode": "fodder",
        "sliders": [
          {
            "key": "a",
            "label": "Total units",
            "defaultValue": 2,
            "min": 2,
            "max": 100,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "Ariba / Arun",
        "mode": "reciprocal",
        "sliders": [
          {
            "key": "a",
            "label": "Ariba as % of Arun",
            "defaultValue": 120,
            "min": 1,
            "max": 300,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Left-handed puzzle",
        "mode": "remove",
        "sliders": [
          {
            "key": "a",
            "label": "Remove selected",
            "defaultValue": 50,
            "min": 0,
            "max": 99,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Remove other",
            "defaultValue": 0,
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S25",
    "num": 25,
    "title": "Changing Whole – Fodder and Left-Handed Puzzle",
    "idea": "How does a changing denominator affect percentages?",
    "source": "13 Q8; 27 Try This; 30 Q14",
    "guard": "Update numerator and denominator; fictional avatars; no identity data."
  },
  {
    "equation": "Nested share = first rate × second rate",
    "challenge": "30% of 50% of 200?",
    "answer": [
      30
    ],
    "solution": "200×0.5×0.3 = 30.",
    "cases": [
      {
        "label": "160 students",
        "mode": "nested",
        "sliders": [
          {
            "key": "a",
            "label": "Whole students",
            "defaultValue": 160,
            "min": 1,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Grade 8 share",
            "defaultValue": 40,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Girls within grade",
            "defaultValue": 60,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p1"
      },
      {
        "label": "150 students",
        "mode": "nested",
        "sliders": [
          {
            "key": "a",
            "label": "Whole students",
            "defaultValue": 150,
            "min": 1,
            "max": 500,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Grade 8 share",
            "defaultValue": 40,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Girls within grade",
            "defaultValue": 60,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Swap operands",
        "mode": "commute",
        "sliders": [
          {
            "key": "a",
            "label": "x",
            "defaultValue": 5,
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "y",
            "defaultValue": 40,
            "min": 0,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S26",
    "num": 26,
    "title": "Nested Percentages and Commutativity",
    "idea": "What does a percentage of another percentage mean?",
    "source": "29 Q7–8",
    "guard": "Do not invent an integer solution for 160; nested rates have explicit bases."
  },
  {
    "equation": "Area = length × breadth",
    "challenge": "Double length, keep area: new breadth as % of original?",
    "answer": [
      50
    ],
    "solution": "Breadth must be multiplied by 1/2.",
    "cases": [
      {
        "label": "Region E",
        "mode": "area",
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Lock area",
        "mode": "rectangle",
        "sliders": [
          {
            "key": "a",
            "label": "Length change",
            "defaultValue": 10,
            "min": -75,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      },
      {
        "label": "Equal reverse change",
        "mode": "rectangleFree",
        "sliders": [
          {
            "key": "a",
            "label": "Length change",
            "defaultValue": 10,
            "min": -75,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Breadth change",
            "defaultValue": -10,
            "min": -75,
            "max": 200,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p3"
      }
    ],
    "id": "CH01-S27",
    "num": 27,
    "title": "Percentage Area and Constant-Area Rectangle",
    "idea": "How can a shape change without changing its area?",
    "source": "28 Q6 diagram; 29 Q11",
    "guard": "Use exact synthetic coordinates matching diagram; area units squared; positive lengths."
  },
  {
    "equation": "Combined rate requires subgroup sizes",
    "challenge": "100 each, 26% and 37%: combined rate?",
    "answer": [
      31.5
    ],
    "solution": "(26+37)/200 × 100 = 31.5%.",
    "cases": [
      {
        "label": "Known graph facts",
        "mode": "dataFacts",
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Hypothetical counts",
        "mode": "weighted",
        "sliders": [
          {
            "key": "a",
            "label": "Group A count",
            "defaultValue": 100,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "b",
            "label": "Group A rate",
            "defaultValue": 26,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          },
          {
            "key": "d",
            "label": "Group B count",
            "defaultValue": 100,
            "min": 1,
            "max": 1000,
            "step": 1,
            "unit": "",
            "ui": "stepper"
          },
          {
            "key": "e",
            "label": "Group B rate",
            "defaultValue": 37,
            "min": 0,
            "max": 100,
            "step": 1,
            "unit": "%",
            "ui": "stepper"
          }
        ],
        "id": "p2"
      }
    ],
    "id": "CH01-S28",
    "num": 28,
    "title": "Percentage Data Detective",
    "idea": "What can and cannot be concluded from a percentage bar graph?",
    "source": "30 Q15 graph",
    "guard": "Keep source 2023 label and definitions; no extrapolation or demographic stereotype; review rounded child labels."
  },
  {
    "equation": "No pair may be a knight move apart",
    "challenge": "Place eight nonattacking knights and explain.",
    "answer": null,
    "solution": "A full rank works: all knights have row difference zero. Other valid placements are accepted.",
    "cases": [
      {
        "label": "Chessboard",
        "mode": "knights",
        "sliders": [],
        "id": "p1"
      }
    ],
    "id": "CH01-S29",
    "num": 29,
    "title": "Peaceful Knights – Optional Logic Puzzle",
    "idea": "Can you place eight knights so none attacks another?",
    "source": "32 closing puzzle",
    "guard": "No extra chess constraints; optional extension, not percentage curriculum."
  }
];
export function getInitialState(activity, preset = activity.cases[0].id) {
  const selected = activity.cases.find(c => c.id === preset) || activity.cases[0];
  return { preset: selected.id, values: Object.fromEntries(selected.sliders.map(s => [s.key,s.defaultValue])) };
}
export function clampValue(control, raw) {
  if (!control || raw === '' || !Number.isFinite(Number(raw))) return control?.defaultValue ?? 0;
  const v = Math.min(control.max, Math.max(control.min, Number(raw)));
  return Number((control.min + Math.round((v-control.min)/control.step)*control.step).toFixed(8));
}
export function getCase(activity,state) { return activity.cases.find(c => c.id === state.preset) || activity.cases[0]; }
