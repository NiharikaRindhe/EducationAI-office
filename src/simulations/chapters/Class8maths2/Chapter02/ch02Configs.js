export const MODULES = [
  {
    "id": "CH02-L01",
    "title": "Square Doubling and Paper Dissection",
    "activities": [
      "CH02-S01",
      "CH02-S02"
    ]
  },
  {
    "id": "CH02-L02",
    "title": "Half-Area Construction",
    "activities": [
      "CH02-S03"
    ]
  },
  {
    "id": "CH02-L03",
    "title": "Isosceles Right Triangles and Root Bounds",
    "activities": [
      "CH02-S04",
      "CH02-S05"
    ]
  },
  {
    "id": "CH02-L04",
    "title": "Irrationality Reasoning Lab",
    "activities": [
      "CH02-S06"
    ]
  },
  {
    "id": "CH02-L05",
    "title": "Visual Proof of Baudhāyana’s Theorem",
    "activities": [
      "CH02-S07",
      "CH02-S08",
      "CH02-S09"
    ]
  },
  {
    "id": "CH02-L06",
    "title": "Missing Sides and Area Multiples",
    "activities": [
      "CH02-S10",
      "CH02-S11"
    ]
  },
  {
    "id": "CH02-L07",
    "title": "Integer Triple Search and Scaling",
    "activities": [
      "CH02-S12",
      "CH02-S13"
    ]
  },
  {
    "id": "CH02-L08",
    "title": "Odd-Square Triple Generator",
    "activities": [
      "CH02-S14"
    ]
  },
  {
    "id": "CH02-L09",
    "title": "Fermat’s Last Theorem Exploration",
    "activities": [
      "CH02-S15"
    ]
  },
  {
    "id": "CH02-L10",
    "title": "Lotus and Hidden Depth",
    "activities": [
      "CH02-S16"
    ]
  },
  {
    "id": "CH02-L11",
    "title": "Diagonals, Rhombus and Area Difference",
    "activities": [
      "CH02-S17",
      "CH02-S18"
    ]
  },
  {
    "id": "CH02-L12",
    "title": "Dot Lattice and Equilateral Area",
    "activities": [
      "CH02-S19",
      "CH02-S20"
    ]
  },
  {
    "id": "CH02-L13",
    "title": "Find the Colours Logic Extension",
    "activities": [
      "CH02-S21"
    ]
  }
];
export const ACTIVITIES = [
  {
    "id": "CH02-S01",
    "num": 1,
    "title": "Double the Area, Not the Side",
    "source": "33–35",
    "idea": "How can a square be twice as large without doubling its side?",
    "challenge": "Starting with side 3, construct squares of areas 18 and 36; explain why the first has side 3√2.",
    "guard": "Model exact perpendicular diagonals and congruent regions; show lengths in units and areas in square units.",
    "expected": "A square on the diagonal has area 2s²; doubling the side gives 4s². Congruent triangles establish the 2:1 area relation.",
    "steps": [
      "1. Start with side 4; predict the side needed for twice the area.",
      "2. Double the side to 8 and count 64 unit squares.",
      "3. Construct a square on the diagonal of the original square.",
      "4. Reveal the congruent triangular regions and compare 16, 32 and 64 square units.",
      "5. Change the initial side and build a three-square doubling sequence."
    ],
    "cases": [
      {
        "label": "Side 4",
        "mode": "double",
        "values": {
          "s": 4,
          "step": 2
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Side 3",
        "mode": "double",
        "values": {
          "s": 3,
          "step": 2
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "double",
        "values": {
          "s": 4,
          "step": 2
        },
        "sliders": [
          {
            "key": "s",
            "label": "Side",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "18;36;3√2",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S02",
    "num": 2,
    "title": "Virtual Paper Cutting – Double a Square",
    "source": "35; 39 Q1",
    "idea": "Can rearranging pieces double an area without stretching paper?",
    "challenge": "Complete the alternate cut pattern from p.39 without a ghost outline.",
    "guard": "No scaling of pieces; validate boundary, overlap, gap and area; accept rotations and equivalent valid arrangements.",
    "expected": "Both arrangements cover a square of area 32 with no overlaps or gaps; each uses all the original paper.",
    "steps": [
      "1. Select two identical squares of side 4.",
      "2. Predict the combined area.",
      "3. Cut the second square into four triangles and place them along the sides of the first.",
      "4. Repeat using both squares cut along a diagonal, arranging all four halves into a larger square.",
      "5. Compare the two constructions and explain conservation of area."
    ],
    "cases": [
      {
        "label": "Four corner pieces",
        "mode": "cutCorners",
        "values": {
          "s": 4
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Four diagonal halves",
        "mode": "cutHalves",
        "values": {
          "s": 4
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Custom cuts",
        "mode": "cutHalves",
        "values": {
          "s": 5
        },
        "sliders": [
          {
            "key": "s",
            "label": "Side",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": " units"
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "",
    "assessment": "dissection"
  },
  {
    "id": "CH02-S03",
    "num": 3,
    "title": "Half-a-Square Folding Studio",
    "source": "36–37",
    "idea": "Why does halving the side produce one quarter of the area, not one half?",
    "challenge": "Construct a half-area square from a square of area 50; find the inner area 25 and side 5.",
    "guard": "Fold animation must not count overlapped paper layers as area of the planar outline; midpoints exact.",
    "expected": "Original area 36; half-side square 9; midpoint square 18. Four removed corner triangles total 18. Inner side 3√2.",
    "steps": [
      "1. Begin with side 6 and predict the area of a side-3 square.",
      "2. Place marks at the midpoints of all four sides.",
      "3. Join the marks, then fold the corners inward.",
      "4. Unfold and compare the central square with the four corner triangles.",
      "5. Explain why PQRS has equal sides and four right angles."
    ],
    "cases": [
      {
        "label": "Side 6",
        "mode": "fold",
        "values": {
          "s": 6,
          "step": 2
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Area 50",
        "mode": "fold",
        "values": {
          "s": 7.0710678118654755,
          "step": 2
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "fold",
        "values": {
          "s": 6,
          "step": 2
        },
        "sliders": [
          {
            "key": "s",
            "label": "Side",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "25;5",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S04",
    "num": 4,
    "title": "Isosceles Right Triangle – Find the Diagonal",
    "source": "37; 39 Q2–3; 40–41 Examples 1–2",
    "idea": "How does doubling a square reveal the hypotenuse of an equal-legged right triangle?",
    "challenge": "Find c for a=9, and bound it between 12.7 and 12.8.",
    "guard": "Do not generalize c=a√2 to arbitrary isosceles triangles; retain exact radicals and positive lengths.",
    "expected": "c=a√2; a=c/√2. For c=10, legs are 5√2 each; right-angle condition essential.",
    "steps": [
      "1. Set a=1 and derive c²=2 from the two square areas.",
      "2. Increase a to 3 and predict the hypotenuse.",
      "3. Set a=12 and find √288=12√2 between 16 and 17.",
      "4. Switch to known c=√72; find equal legs 6.",
      "5. Solve the c=10 case independently."
    ],
    "cases": [
      {
        "label": "Leg 1",
        "mode": "iso",
        "values": {
          "a": 1
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Leg 3",
        "mode": "iso",
        "values": {
          "a": 3
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Leg 4",
        "mode": "iso",
        "values": {
          "a": 4
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "Leg 6",
        "mode": "iso",
        "values": {
          "a": 6
        },
        "sliders": [],
        "id": "p4"
      },
      {
        "label": "Leg 8",
        "mode": "iso",
        "values": {
          "a": 8
        },
        "sliders": [],
        "id": "p5"
      },
      {
        "label": "Leg 9",
        "mode": "iso",
        "values": {
          "a": 9
        },
        "sliders": [],
        "id": "p6"
      },
      {
        "label": "Leg 12",
        "mode": "iso",
        "values": {
          "a": 12
        },
        "sliders": [],
        "id": "p7"
      },
      {
        "label": "Hypotenuse √72",
        "mode": "isoInverse",
        "values": {
          "c": 8.48528137423857,
          "c2": 72
        },
        "sliders": [],
        "id": "p8"
      },
      {
        "label": "Hypotenuse 10",
        "mode": "isoInverse",
        "values": {
          "c": 10,
          "c2": 100
        },
        "sliders": [],
        "id": "p9"
      },
      {
        "label": "Explore",
        "mode": "iso",
        "values": {
          "a": 5
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          }
        ],
        "id": "p10"
      }
    ],
    "answer": "9√2;12.7;12.8",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S05",
    "num": 5,
    "title": "Square Root Zoom – Decimal Bounds",
    "source": "38–39; 39 Q2",
    "idea": "How can we locate √2 without a calculator square-root button?",
    "challenge": "Bound √128 between consecutive tenths (11.3 and 11.4), explaining the comparison.",
    "guard": "Use exact decimal rational arithmetic for endpoint comparisons; a finite search or rounded display is not proof of irrationality. Handle exact-square targets with equality.",
    "expected": "1.414²=1.999396 and 1.415²=2.002225; hence 1.414<√2<1.415. For √18, 4.2<√18<4.3.",
    "steps": [
      "1. Compare 1² and 2² with 2.",
      "2. Find consecutive tenths 1.4 and 1.5.",
      "3. Zoom to 1.41 and 1.42.",
      "4. Zoom to 1.414 and 1.415; compare squared endpoints.",
      "5. Repeat for target 18 and record one-decimal bounds."
    ],
    "cases": [
      {
        "label": "√2 · 0 decimal places",
        "mode": "bounds",
        "values": {
          "r": 2,
          "q": 0
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "√2 · 1 decimal places",
        "mode": "bounds",
        "values": {
          "r": 2,
          "q": 1
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "√2 · 2 decimal places",
        "mode": "bounds",
        "values": {
          "r": 2,
          "q": 2
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "√2 · 3 decimal places",
        "mode": "bounds",
        "values": {
          "r": 2,
          "q": 3
        },
        "sliders": [],
        "id": "p4"
      },
      {
        "label": "√18",
        "mode": "bounds",
        "values": {
          "r": 18,
          "q": 1
        },
        "sliders": [],
        "id": "p5"
      },
      {
        "label": "√32",
        "mode": "bounds",
        "values": {
          "r": 32,
          "q": 1
        },
        "sliders": [],
        "id": "p6"
      },
      {
        "label": "√72",
        "mode": "bounds",
        "values": {
          "r": 72,
          "q": 1
        },
        "sliders": [],
        "id": "p7"
      },
      {
        "label": "√128",
        "mode": "bounds",
        "values": {
          "r": 128,
          "q": 1
        },
        "sliders": [],
        "id": "p8"
      },
      {
        "label": "√162",
        "mode": "bounds",
        "values": {
          "r": 162,
          "q": 1
        },
        "sliders": [],
        "id": "p9"
      },
      {
        "label": "√25",
        "mode": "bounds",
        "values": {
          "r": 25,
          "q": 1
        },
        "sliders": [],
        "id": "p10"
      },
      {
        "label": "Explore",
        "mode": "bounds",
        "values": {
          "r": 2,
          "q": 3
        },
        "sliders": [
          {
            "key": "r",
            "label": "Target area",
            "min": 1,
            "max": 300,
            "step": 1,
            "unit": ""
          },
          {
            "key": "q",
            "label": "Decimal places",
            "min": 0,
            "max": 5,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p11"
      }
    ],
    "answer": "11.3;11.4",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S06",
    "num": 6,
    "title": "Why √2 Cannot Be a Fraction – Proof Lab",
    "source": "38–39",
    "idea": "Why can no terminating decimal or fraction of positive integers have square exactly 2?",
    "challenge": "Explain why testing the first 100 fractions cannot prove the statement; complete the parity argument.",
    "guard": "Keep the proof about positive integers and √2; no assertion that all nonterminating decimals are irrational. The textbook marks fraction proof for further study; supply guided enrichment, not a mandatory formal proof.",
    "expected": "Squares of integers have even prime exponents. The factor 2 in 2n² occurs an odd number of times, impossible in m²; √2 is not rational.",
    "steps": [
      "1. Test 1.4, 1.41, 1.414 and observe nonzero residuals.",
      "2. Represent a terminating decimal with k decimal places and a nonzero final digit; inspect its square’s final digit.",
      "3. Assume √2=m/n, multiply to obtain m²=2n².",
      "4. Pair prime factors of 2 in m² and 2n² and identify even/odd contradiction.",
      "5. Arrange the reasoning cards and distinguish proof from testing examples."
    ],
    "cases": [
      {
        "label": "Test 1.4",
        "mode": "decimalProof",
        "values": {
          "d": 1.4
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Test 1.41",
        "mode": "decimalProof",
        "values": {
          "d": 1.41
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Test 1.414",
        "mode": "decimalProof",
        "values": {
          "d": 1.414
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "Decimal tiles",
        "mode": "decimalProof",
        "values": {
          "d": 1.414
        },
        "sliders": [
          {
            "key": "d",
            "label": "Decimal candidate",
            "min": 1,
            "max": 2,
            "step": 0.001,
            "unit": ""
          }
        ],
        "id": "p4"
      },
      {
        "label": "Prime parity",
        "mode": "fractionProof",
        "values": {
          "a": 6,
          "b": 4,
          "step": 0
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p5"
      }
    ],
    "answer": "",
    "assessment": "reasoning"
  },
  {
    "id": "CH02-S07",
    "num": 7,
    "title": "Baudhāyana’s Two-Square Construction",
    "source": "41–44",
    "idea": "How can two unequal squares be combined into one square with the sum of their areas?",
    "challenge": "Repeat with a=2,b=5; explain why the combined area is 29 even though the outer side is not an integer.",
    "guard": "Use a≤b in this construction (swap labels for other input); a=b handled by doubling route or degenerate-piece handling. Do not establish the result solely from a precomputed area label.",
    "expected": "Outer figure has equal hypotenuse-length sides and 90° angles; the region totals are equal by congruence. Area is 9+16=25.",
    "steps": [
      "1. Set a=3,b=4 and join squares along their aligned baseline.",
      "2. Mark the a×b rectangle as on p.42–43 and draw its diagonal.",
      "3. Construct three congruent right triangles around the hypotenuse following the source order.",
      "4. Inspect all four outer angles; use complementary angles to establish right angles.",
      "5. Compare T+U+V with V+W+X; identify common piece and congruent pairs."
    ],
    "cases": [
      {
        "label": "3 and 4",
        "mode": "unequalProof",
        "values": {
          "a": 3,
          "b": 4,
          "step": 4
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "2 and 5",
        "mode": "unequalProof",
        "values": {
          "a": 2,
          "b": 5,
          "step": 4
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "unequalProof",
        "values": {
          "a": 3,
          "b": 5,
          "step": 2
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "29",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S08",
    "num": 8,
    "title": "Combine Unequal Squares – Cut and Rearrange",
    "source": "45–46",
    "idea": "Can three pieces from two squares exactly fill a square on a hypotenuse?",
    "challenge": "Complete the construction for 5 and 12 (target side 13, area 169).",
    "guard": "Validate rigid transformations and polygon union; no clipping or stretching; restrict to a<b for the nondegenerate three-piece activity.",
    "expected": "Target area 9+25=34; side √34. Original and rearranged regions use identical pieces.",
    "steps": [
      "1. Join a side-3 square to a side-5 square with common baseline.",
      "2. Mark the cut meeting point at distance b−a from the larger square’s left edge.",
      "3. Make the two diagonal cuts shown in the source.",
      "4. Rearrange the three pieces into a square and overlay them on the hypotenuse square.",
      "5. Verify area conservation and explain why pieces fit."
    ],
    "cases": [
      {
        "label": "3 and 5",
        "mode": "cutUnequal",
        "values": {
          "a": 3,
          "b": 5
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "5 and 12",
        "mode": "cutUnequal",
        "values": {
          "a": 5,
          "b": 12
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "cutUnequal",
        "values": {
          "a": 3,
          "b": 5
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "",
    "assessment": "dissection"
  },
  {
    "id": "CH02-S09",
    "num": 9,
    "title": "Three Squares on a Right Triangle",
    "source": "46–47; 53 Q4",
    "idea": "What relationship connects the areas of squares on the three sides of a right triangle?",
    "challenge": "Explain why c>a and c>b for positive a,b.",
    "guard": "Only label the hypotenuse in a right triangle; in comparison mode call c the opposite side; no automatic right-triangle theorem for other angles.",
    "expected": "For right triangles a²+b²=c² and c is longer than either positive leg. Non-right comparison is an added contrast, not a replacement for the proof.",
    "steps": [
      "1. Set legs 3 and 4; predict the hypotenuse area.",
      "2. Reveal the squares of areas 9,16,25.",
      "3. Change to 5 and 12; compare 25+144 with 169.",
      "4. Rotate the triangle and identify the hypotenuse again.",
      "5. In optional comparison mode, keep legs fixed but change the included angle to see that the equality is not guaranteed."
    ],
    "cases": [
      {
        "label": "3–4–5",
        "mode": "three",
        "values": {
          "a": 3,
          "b": 4,
          "angle": 90,
          "rot": 0
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "5–12–13",
        "mode": "three",
        "values": {
          "a": 5,
          "b": 12,
          "angle": 90,
          "rot": 0
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Rotate / compare",
        "mode": "three",
        "values": {
          "a": 3,
          "b": 4,
          "angle": 90,
          "rot": 0
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "angle",
            "label": "Included angle",
            "min": 30,
            "max": 150,
            "step": 5,
            "unit": "°"
          },
          {
            "key": "rot",
            "label": "Rotation",
            "min": 0,
            "max": 360,
            "step": 15,
            "unit": "°"
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "",
    "assessment": "reasoning"
  },
  {
    "id": "CH02-S10",
    "num": 10,
    "title": "Missing Side – Draw, Measure, Verify",
    "source": "47 Q1–2,4; 52–53 Q2",
    "idea": "How do we calculate an unknown side and check a drawing?",
    "challenge": "For c=25 and one leg 7, find the other leg 24; reject c=5 and leg=6 as impossible.",
    "guard": "Require c>known leg>0 in inverse mode; no negative radicands, no zero-length triangle; identify c opposite the right-angle marker, not by orientation.",
    "expected": "All exact answers in Section 5; measurements are approximate, symbolic answers exact.",
    "steps": [
      "1. Draw legs 5 cm and 12 cm using a right-angle guide; measure c before calculation.",
      "2. Use a²+b²=c² to verify 13 cm.",
      "3. Draw c=17 cm and leg 8 cm; calculate 15 cm.",
      "4. Try noninteger cases and all six rotated diagrams on p.53.",
      "5. Explain why subtracting squares is required for a missing leg."
    ],
    "cases": [
      {
        "label": "Legs 5, 12 cm",
        "mode": "missingC",
        "values": {
          "a": 5,
          "b": 12,
          "rot": 0
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Hypotenuse 17, leg 8 cm",
        "mode": "missingB",
        "values": {
          "c": 17,
          "a": 8,
          "rot": 0
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Hypotenuse 25, leg 7",
        "mode": "missingB",
        "values": {
          "c": 25,
          "a": 7,
          "rot": 0
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "Impossible case",
        "mode": "missingB",
        "values": {
          "c": 5,
          "a": 6,
          "rot": 0
        },
        "sliders": [],
        "id": "p4"
      },
      {
        "label": "√150 and 10",
        "mode": "missingC",
        "values": {
          "a": 12.24744871391589,
          "b": 10,
          "rot": 90
        },
        "sliders": [],
        "id": "p5"
      },
      {
        "label": "Explore",
        "mode": "missingC",
        "values": {
          "a": 3,
          "b": 4,
          "rot": 0
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "rot",
            "label": "Rotation",
            "min": 0,
            "max": 360,
            "step": 15,
            "unit": "°"
          }
        ],
        "id": "p6"
      },
      {
        "label": "Explore missing leg",
        "mode": "missingB",
        "values": {
          "c": 13,
          "a": 5,
          "rot": 0
        },
        "sliders": [
          {
            "key": "c",
            "label": "Hypotenuse",
            "min": 1,
            "max": 30,
            "step": 1,
            "unit": ""
          },
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "rot",
            "label": "Rotation",
            "min": 0,
            "max": 360,
            "step": 15,
            "unit": "°"
          }
        ],
        "id": "p7"
      }
    ],
    "answer": "24;impossible",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S11",
    "num": 11,
    "title": "Build a Square of Triple or Quintuple Area",
    "source": "47 Q3",
    "idea": "Can we combine square areas repeatedly to construct an exact target?",
    "challenge": "Build a square of area 45 from a side-3 original square using only allowed square operations.",
    "guard": "Preserve exact area across radical side lengths; each combine step must use perpendicular legs and a square on the hypotenuse.",
    "expected": "Triple area side s√3; quintuple area side s√5. Area sums do not add side lengths.",
    "steps": [
      "1. Start with a square of side 2 (area 4).",
      "2. Make an area-8 square by doubling.",
      "3. Combine area-8 and area-4 squares to construct area 12.",
      "4. Construct area 16 by doubling area 8; combine area 16 and area 4 for area 20.",
      "5. Compare the side multipliers √3 and √5."
    ],
    "cases": [
      {
        "label": "Triple area",
        "mode": "multiple",
        "values": {
          "s": 2,
          "k": 3,
          "step": 4
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Quintuple area",
        "mode": "multiple",
        "values": {
          "s": 2,
          "k": 5,
          "step": 4
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Build area 45",
        "mode": "multiple",
        "values": {
          "s": 3,
          "k": 5,
          "step": 0
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      },
      {
        "label": "Explore",
        "mode": "multiple",
        "values": {
          "s": 2,
          "k": 3,
          "step": 0
        },
        "sliders": [
          {
            "key": "s",
            "label": "Side",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "k",
            "label": "Area multiplier",
            "min": 2,
            "max": 5,
            "step": 1,
            "unit": ""
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p4"
      }
    ],
    "answer": "45",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S12",
    "num": 12,
    "title": "Baudhāyana Triple Hunt",
    "source": "48–49",
    "idea": "Which three positive integers can be the sides of a right triangle?",
    "challenge": "Find all triples with c≤15 and classify each.",
    "guard": "Use exact integer squares; canonical order avoids counting swapped legs twice; positive integer condition required.",
    "expected": "Valid triples: (3,4,5),(6,8,10),(5,12,13),(9,12,15),(8,15,17),(12,16,20). Primitive: (3,4,5),(5,12,13),(8,15,17).",
    "steps": [
      "1. Try (3,4,5) and (4,5,6).",
      "2. Compare squares rather than adding the side lengths.",
      "3. Search all candidates with 1≤a≤b<c≤20.",
      "4. Group the six valid triples by common factors.",
      "5. Explain why only three in the range are primitive."
    ],
    "cases": [
      {
        "label": "3, 4, 5",
        "mode": "triple",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "4, 5, 6",
        "mode": "triple",
        "values": {
          "a": 4,
          "b": 5,
          "c": 6
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Test integers",
        "mode": "triple",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "c",
            "label": "Third side",
            "min": 1,
            "max": 40,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      },
      {
        "label": "Search to 20",
        "mode": "tripleSearch",
        "values": {
          "n": 20,
          "primitive": 0
        },
        "sliders": [],
        "id": "p4"
      },
      {
        "label": "Search / filter",
        "mode": "tripleSearch",
        "values": {
          "n": 15,
          "primitive": 0
        },
        "sliders": [
          {
            "key": "n",
            "label": "Upper limit",
            "min": 2,
            "max": 40,
            "step": 1,
            "unit": ""
          },
          {
            "key": "primitive",
            "label": "Primitive only (1 = yes)",
            "min": 0,
            "max": 1,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p5"
      }
    ],
    "answer": "3,4,5;5,12,13;6,8,10;9,12,15",
    "assessment": "triples"
  },
  {
    "id": "CH02-S13",
    "num": 13,
    "title": "Scale and Simplify a Triple",
    "source": "48–49; 53 Q5–6",
    "idea": "Why do scaled right triangles remain right triangles and how can we identify their simplest triple?",
    "challenge": "Reduce (15,36,39) to (5,12,13) and justify the true/false statement on p.53 Q5.",
    "guard": "HCF includes all three terms; scale k positive integer for integer triple mode; distinguish similar from congruent.",
    "expected": "(ka)²+(kb)²=k²(a²+b²)=(kc)². Dividing by the HCF gives a primitive triple; scale factors greater than 1 produce nonprimitive versions.",
    "steps": [
      "1. Begin with (3,4,5) and scale by 2,3,10.",
      "2. Compare the three squares before and after scaling.",
      "3. Select (9,12,15) and divide by common factor 3.",
      "4. Generate five scaled versions of each primitive triple with c≤20 (scaled results may exceed 20).",
      "5. Show algebraically why the common k² factor preserves equality."
    ],
    "cases": [
      {
        "label": "3–4–5",
        "mode": "scale",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "k": 2
        },
        "sliders": [
          {
            "key": "k",
            "label": "Scale factor",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p1"
      },
      {
        "label": "5–12–13",
        "mode": "scale",
        "values": {
          "a": 5,
          "b": 12,
          "c": 13,
          "k": 2
        },
        "sliders": [
          {
            "key": "k",
            "label": "Scale factor",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p2"
      },
      {
        "label": "8–15–17",
        "mode": "scale",
        "values": {
          "a": 8,
          "b": 15,
          "c": 17,
          "k": 2
        },
        "sliders": [
          {
            "key": "k",
            "label": "Scale factor",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      },
      {
        "label": "9–12–15",
        "mode": "scale",
        "values": {
          "a": 9,
          "b": 12,
          "c": 15,
          "k": 2
        },
        "sliders": [
          {
            "key": "k",
            "label": "Scale factor",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p4"
      },
      {
        "label": "15–36–39",
        "mode": "scale",
        "values": {
          "a": 15,
          "b": 36,
          "c": 39,
          "k": 2
        },
        "sliders": [
          {
            "key": "k",
            "label": "Scale factor",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p5"
      }
    ],
    "answer": "5;12;13",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S14",
    "num": 14,
    "title": "Odd Number Square Builder – Generate Triples",
    "source": "49–50 Q1–3",
    "idea": "How can adding an odd square to a square produce another square?",
    "challenge": "Generate m=17: (17,144,145); explain why (8,15,17) cannot appear because neither leg equals 16.",
    "guard": "Require odd m≥3; m=1 yields a zero leg. Do not describe this as a generator of every primitive triple; use scalable grid or grouped counts for large n.",
    "expected": "(n−1)²+(2n−1)=n²; if 2n−1=m², n=(m²+1)/2. Generated positive triples are primitive because two sides are consecutive. Not all primitive triples are generated.",
    "steps": [
      "1. Build squares 1,4,9,16 by adding 1,3,5,7 dots.",
      "2. Add the fifth layer of 9 dots; see 4²+3²=5².",
      "3. Select odd square 25; obtain (5,12,13).",
      "4. Generate triples using m=7,9,11,13,15.",
      "5. Inspect consecutive legs/hypotenuse, then compare (8,15,17) with generated triples."
    ],
    "cases": [
      {
        "label": "Odd layers",
        "mode": "layers",
        "values": {
          "n": 5
        },
        "sliders": [
          {
            "key": "n",
            "label": "Layer number",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p1"
      },
      {
        "label": "Generate triple",
        "mode": "odd",
        "values": {
          "m": 3
        },
        "sliders": [
          {
            "key": "m",
            "label": "Odd number",
            "min": 3,
            "max": 17,
            "step": 2,
            "unit": ""
          }
        ],
        "id": "p2"
      },
      {
        "label": "Odd square 25",
        "mode": "odd",
        "values": {
          "m": 5
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "Odd square 289",
        "mode": "odd",
        "values": {
          "m": 17
        },
        "sliders": [],
        "id": "p4"
      }
    ],
    "answer": "17;144;145",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S15",
    "num": 15,
    "title": "From Squares to Higher Powers – Fermat Explorer",
    "source": "50–51",
    "idea": "Does the pattern of integer triples continue when squares are replaced by cubes or fourth powers?",
    "challenge": "Explain why no match up to 20 is not a proof for all positive integers.",
    "guard": "No claim that the search proves the theorem; avoid zero/negative inputs; bound the computation and use exact integers. Historical title is retained but the problem is no longer open.",
    "expected": "Solutions exist for n=2; Fermat’s Last Theorem states none exist in positive integers for integer n>2. The textbook records Wiles proving it in 1994.",
    "steps": [
      "1. Find 3²+4²=5².",
      "2. Test the same numbers for n=3.",
      "3. Search all ordered positive integer candidates within 20 for n=3 and n=4.",
      "4. Compare finite-search observations with the statement of Fermat’s Last Theorem.",
      "5. Read the historical story of Andrew Wiles and explain the difference between evidence and proof."
    ],
    "cases": [
      {
        "label": "Compare powers",
        "mode": "power",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "k": 2
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "c",
            "label": "z",
            "min": 1,
            "max": 40,
            "step": 1,
            "unit": ""
          },
          {
            "key": "k",
            "label": "Exponent",
            "min": 2,
            "max": 5,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p1"
      },
      {
        "label": "Bounded search",
        "mode": "powerSearch",
        "values": {
          "n": 20,
          "k": 3
        },
        "sliders": [
          {
            "key": "n",
            "label": "Upper limit",
            "min": 2,
            "max": 40,
            "step": 1,
            "unit": ""
          },
          {
            "key": "k",
            "label": "Exponent",
            "min": 2,
            "max": 5,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p2"
      }
    ],
    "answer": "",
    "assessment": "reasoning"
  },
  {
    "id": "CH02-S16",
    "num": 16,
    "title": "The Lotus in the Lake – Līlāvatī",
    "source": "52",
    "idea": "How can a bending lotus reveal a hidden depth?",
    "challenge": "Set h=2,d=6; calculate depth 8 and explain why the stem length is 10.",
    "guard": "Model straight rigid stem anchored at bottom, initially vertical, level surface, unchanged length; require d>h>0 for positive depth. No claim about real flexible plants.",
    "expected": "x=(d²−h²)/(2h). For h=1,d=3, depth 4 and stem length 5.",
    "steps": [
      "1. Start with h=1 and d=3 as in the textbook.",
      "2. Predict the lake depth before showing the geometry.",
      "3. Rotate the fixed-length stem to the water surface; identify legs x,d and hypotenuse x+h.",
      "4. Build d²+x²=(x+h)² and cancel x².",
      "5. Solve x=4 and verify 3²+4²=5²."
    ],
    "cases": [
      {
        "label": "Textbook lotus",
        "mode": "lotus",
        "values": {
          "h": 1,
          "d": 3,
          "step": 0
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p1"
      },
      {
        "label": "Transfer lotus",
        "mode": "lotus",
        "values": {
          "h": 2,
          "d": 6,
          "step": 0
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "lotus",
        "values": {
          "h": 1,
          "d": 3,
          "step": 0
        },
        "sliders": [
          {
            "key": "h",
            "label": "Height above water",
            "min": 1,
            "max": 10,
            "step": 1,
            "unit": ""
          },
          {
            "key": "d",
            "label": "Horizontal reach",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": ""
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "8;10",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S17",
    "num": 17,
    "title": "Rectangle Diagonal and Rhombus Design Lab",
    "source": "52 Q1; 53 Q3,6",
    "idea": "How can hidden right triangles help us calculate diagonals or sides of other shapes?",
    "challenge": "For rhombus diagonals 16 and 30, find side 17.",
    "guard": "Rhombus diagonals bisect each other at right angles; use half-diagonals, not full diagonals; do not extend perpendicular-diagonal property to all rectangles.",
    "expected": "Rhombus side √(12²+35²)=37. Rectangle diagonal √(w²+h²).",
    "steps": [
      "1. Draw a square of side 5 and reveal diagonal 5√2.",
      "2. Build rectangle 5×12 and calculate diagonal 13.",
      "3. Switch to a rhombus with diagonals 24 and 70.",
      "4. Reveal the four right triangles with legs 12 and 35.",
      "5. Generate five rectangles with integer sides and diagonals using triples."
    ],
    "cases": [
      {
        "label": "Square side 5",
        "mode": "rectangle",
        "values": {
          "a": 5,
          "b": 5
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Rectangle 5 × 12",
        "mode": "rectangle",
        "values": {
          "a": 5,
          "b": 12
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Rhombus 24, 70",
        "mode": "rhombus",
        "values": {
          "a": 24,
          "b": 70
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "Rhombus 16, 30",
        "mode": "rhombus",
        "values": {
          "a": 16,
          "b": 30
        },
        "sliders": [],
        "id": "p4"
      },
      {
        "label": "Explore",
        "mode": "rectangle",
        "values": {
          "a": 5,
          "b": 12
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          }
        ],
        "id": "p5"
      },
      {
        "label": "Explore rhombus",
        "mode": "rhombus",
        "values": {
          "a": 24,
          "b": 70
        },
        "sliders": [
          {
            "key": "a",
            "label": "Diagonal p",
            "min": 1,
            "max": 80,
            "step": 1,
            "unit": ""
          },
          {
            "key": "b",
            "label": "Diagonal q",
            "min": 1,
            "max": 80,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p6"
      }
    ],
    "answer": "17",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S18",
    "num": 18,
    "title": "Subtract One Square from Another",
    "source": "53 Q7",
    "idea": "How can we construct a square equal in area to the difference of two squares?",
    "challenge": "Construct an area-difference square for original sides 13 and 5; side 12, area 144.",
    "guard": "Require b>a>0 for nondegenerate construction; distinguish b−a from √(b²−a²); circle intersection is exact in model coordinates.",
    "expected": "BC=√(49−25)=√24=2√6; area 24.",
    "steps": [
      "1. Start with square sides 5 and 7.",
      "2. Predict difference of areas 49−25.",
      "3. Construct segment OB=5, a perpendicular through B and a circle centered at O of radius 7; mark intersection C.",
      "4. Draw square on BC and compare its area with the shaded difference.",
      "5. Explain why BC is a missing leg rather than a difference of side lengths."
    ],
    "cases": [
      {
        "label": "5 and 7",
        "mode": "difference",
        "values": {
          "a": 5,
          "b": 7,
          "step": 0
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p1"
      },
      {
        "label": "5 and 13",
        "mode": "difference",
        "values": {
          "a": 5,
          "b": 13,
          "step": 0
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "difference",
        "values": {
          "a": 5,
          "b": 7,
          "step": 0
        },
        "sliders": [
          {
            "key": "a",
            "label": "Leg / smaller side",
            "min": 1,
            "max": 15,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "b",
            "label": "Second / larger side",
            "min": 1,
            "max": 20,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "12;144",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S19",
    "num": 19,
    "title": "Dot Grid – Which Square Areas Are Possible?",
    "source": "53 Q8(i–ii)",
    "idea": "Can any integer be the area of a square whose vertices lie on a dot grid?",
    "challenge": "Construct a square of area 13 and prove area 6 impossible by listing candidate squares ≤6.",
    "guard": "Validate integer coordinates, equal sides and perpendicular edges; finite-grid failure may be boundary-related, not mathematical impossibility; unrestricted criterion uses integer displacement.",
    "expected": "Positive integer lattice-square areas are precisely positive sums of two integer squares (zero component allowed). Area 3 impossible; 2,4,5 possible.",
    "steps": [
      "1. Construct square with displacement (1,1): area 2.",
      "2. Try target 3 and enumerate integer displacements with squared lengths≤3.",
      "3. Construct area 4 using (2,0) and area 5 using (2,1).",
      "4. Explore targets 1–30; record representations as u²+v².",
      "5. Explain the general construction by rotating (u,v) to (−v,u)."
    ],
    "cases": [
      {
        "label": "Area 2",
        "mode": "latticeTarget",
        "values": {
          "r": 2
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Area 3",
        "mode": "latticeTarget",
        "values": {
          "r": 3
        },
        "sliders": [],
        "id": "p2"
      },
      {
        "label": "Area 4",
        "mode": "latticeTarget",
        "values": {
          "r": 4
        },
        "sliders": [],
        "id": "p3"
      },
      {
        "label": "Area 5",
        "mode": "latticeTarget",
        "values": {
          "r": 5
        },
        "sliders": [],
        "id": "p4"
      },
      {
        "label": "Area 6",
        "mode": "latticeTarget",
        "values": {
          "r": 6
        },
        "sliders": [],
        "id": "p5"
      },
      {
        "label": "Area 13",
        "mode": "latticeTarget",
        "values": {
          "r": 13
        },
        "sliders": [],
        "id": "p6"
      },
      {
        "label": "Build on lattice",
        "mode": "lattice",
        "values": {
          "a": 2,
          "b": 1
        },
        "sliders": [
          {
            "key": "a",
            "label": "Horizontal displacement",
            "min": -5,
            "max": 5,
            "step": 1,
            "unit": ""
          },
          {
            "key": "b",
            "label": "Vertical displacement",
            "min": -5,
            "max": 5,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p7"
      },
      {
        "label": "Search area",
        "mode": "latticeTarget",
        "values": {
          "r": 13
        },
        "sliders": [
          {
            "key": "r",
            "label": "Target area",
            "min": 1,
            "max": 30,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p8"
      }
    ],
    "answer": "13;impossible",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S20",
    "num": 20,
    "title": "Equilateral Triangle – Find the Hidden Height",
    "source": "54 Q9",
    "idea": "How can an altitude turn an equilateral triangle into two right triangles?",
    "challenge": "Find area for side 8 (16√3 square units).",
    "guard": "Altitude bisects the base for an equilateral triangle; no general claim for scalene triangles. Use exact expressions before approximations.",
    "expected": "For side s, height=s√3/2, area=s²√3/4. For side 6, area 9√3≈15.59.",
    "steps": [
      "1. Start with equilateral triangle of side 6.",
      "2. Drop perpendicular from apex and use congruence to establish equal base halves.",
      "3. Use hypotenuse 6 and leg 3 to find height √27=3√3.",
      "4. Calculate ½×6×3√3=9√3 square units.",
      "5. Change side and predict the new area."
    ],
    "cases": [
      {
        "label": "Side 6",
        "mode": "equilateral",
        "values": {
          "s": 6,
          "step": 2
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p1"
      },
      {
        "label": "Side 8",
        "mode": "equilateral",
        "values": {
          "s": 8,
          "step": 2
        },
        "sliders": [
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p2"
      },
      {
        "label": "Explore",
        "mode": "equilateral",
        "values": {
          "s": 6,
          "step": 0
        },
        "sliders": [
          {
            "key": "s",
            "label": "Side",
            "min": 1,
            "max": 12,
            "step": 1,
            "unit": " units"
          },
          {
            "key": "step",
            "label": "Construction step",
            "min": 0,
            "max": 4,
            "step": 1,
            "unit": ""
          }
        ],
        "id": "p3"
      }
    ],
    "answer": "16√3",
    "assessment": "numeric"
  },
  {
    "id": "CH02-S21",
    "num": 21,
    "title": "Find the Colours! – Mislabelled Boxes",
    "source": "54 closing puzzle",
    "idea": "Can opening just one incorrectly labelled box determine all three contents?",
    "challenge": "Solve a fresh round with any single box and explain why opening another is unnecessary.",
    "guard": "Use all three distinct colours, all labels wrong; allow only one opening per round. Symbols/text in addition to colour; optional extension unrelated to theorem proof.",
    "expected": "One opened box identifies which of the two possible derangements is present; the remaining assignments are forced.",
    "steps": [
      "1. Read the rule that every displayed label is wrong.",
      "2. Choose one box to open.",
      "3. If the box labelled RED contains blue balls, place BLUE there.",
      "4. Use the remaining label restrictions to infer the GREEN-labelled box contains red and BLUE-labelled box contains green.",
      "5. Repeat with the other valid derangement."
    ],
    "cases": [
      {
        "label": "Puzzle A",
        "mode": "boxes",
        "values": {
          "round": 0
        },
        "sliders": [],
        "id": "p1"
      },
      {
        "label": "Puzzle B",
        "mode": "boxes",
        "values": {
          "round": 1
        },
        "sliders": [],
        "id": "p2"
      }
    ],
    "answer": "",
    "assessment": "boxes"
  }
];
export const getCase=(a,s)=>a.cases.find(c=>c.id===s.preset)||a.cases[0];
export function getInitialState(a,id=a.cases[0].id){const c=getCase(a,{preset:id});return {preset:c.id,values:{...c.values}};}
export function clampValue(c,raw){const n=Number(raw);if(!Number.isFinite(n))return c.min;return Number(Math.min(c.max,Math.max(c.min,c.min+Math.round((n-c.min)/c.step)*c.step)).toFixed(8));}
