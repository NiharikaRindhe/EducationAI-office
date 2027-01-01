export const MODULES = [
  {
    "id": "CH06-L01",
    "title": "Number Tricks and Algebraic Identities",
    "activities": [
      "CH06-S01",
      "CH06-S02"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L02",
    "title": "Calendar Date Encoding",
    "activities": [
      "CH06-S03",
      "CH06-S04"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L03",
    "title": "Forward and Reverse Pyramids",
    "activities": [
      "CH06-S05",
      "CH06-S06"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L04",
    "title": "Pyramid Patterns and Fibonacci",
    "activities": [
      "CH06-S07",
      "CH06-S08"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L05",
    "title": "Calendar and General Grid Tricks",
    "activities": [
      "CH06-S09",
      "CH06-S10"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L06",
    "title": "Algebra Grid Equations",
    "activities": [
      "CH06-S11"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L07",
    "title": "Digit Products and Optimisation",
    "activities": [
      "CH06-S12",
      "CH06-S13"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L08",
    "title": "Two-Digit Divisibility",
    "activities": [
      "CH06-S14",
      "CH06-S15"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L09",
    "title": "Three-Digit Divisibility",
    "activities": [
      "CH06-S16",
      "CH06-S17"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L10",
    "title": "Repeated Doubling and Reverse Puzzles",
    "activities": [
      "CH06-S18",
      "CH06-S24"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L11",
    "title": "Algebraic Modelling with Counts and Ages",
    "activities": [
      "CH06-S19",
      "CH06-S20",
      "CH06-S21"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L12",
    "title": "Dosa Cart Profit Model",
    "activities": [
      "CH06-S22"
    ],
    "status": "Core"
  },
  {
    "id": "CH06-L13",
    "title": "Odd Number Fraction Patterns",
    "activities": [
      "CH06-S23"
    ],
    "status": "Core"
  }
];
export const ACTIVITIES = [
  {
    "id": "CH06-S01",
    "num": 1,
    "title": "Think of a Number – Algebra Machine",
    "idea": "Why does the trick always end at 2?",
    "source": "135–136, §6.2",
    "module": "CH06-L01",
    "question": "Start with −7 and explain why the result is still 2.",
    "expected": "x → 2x → 2x+4 → x+2 → 2. The original number cancels.",
    "guard": "Keep the original x immutable; division exact; negative starts are an added practice case.",
    "steps": [
      "Choose a number.",
      "Double it.",
      "Add 4.",
      "Divide by 2.",
      "Subtract the original.",
      "Compare three starts."
    ],
    "controls": [
      {
        "key": "x",
        "label": "Starting number",
        "type": "number",
        "min": -30,
        "max": 30,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Start 7",
        "origin": "lesson-plan example",
        "values": {
          "x": 7
        }
      },
      {
        "id": "p2",
        "label": "Start −7",
        "origin": "generated practice",
        "values": {
          "x": -7
        }
      },
      {
        "id": "p3",
        "label": "Zero",
        "origin": "generated practice",
        "values": {
          "x": 0
        }
      }
    ],
    "answer": "2"
  },
  {
    "id": "CH06-S02",
    "num": 2,
    "title": "Invent Your Own Number Trick",
    "idea": "Can you design a trick that always produces a chosen answer?",
    "source": "136, 137, §6.2",
    "module": "CH06-L01",
    "question": "Make a trick using multiplication by 3 that always ends at 5. Example: 3x+15, divide by 3, subtract x.",
    "expected": "Double, add 6, halve, subtract x gives 3; add 10 gives 5. Testing examples is not proof; coefficient of x must vanish.",
    "guard": "Only affine operations with constant operands; no division by zero; exact fractions; distinguish a universal identity from a few passing trials.",
    "steps": [
      "Predict a constant target.",
      "Adapt the add-four step.",
      "Try targets 3 and 5.",
      "Make a new sequence.",
      "Test and prove it."
    ],
    "controls": [
      {
        "key": "x",
        "label": "Starting number",
        "type": "number",
        "min": -30,
        "max": 30,
        "step": 1
      },
      {
        "key": "ops",
        "label": "Operations, comma-separated",
        "type": "text"
      },
      {
        "key": "target",
        "label": "Constant target",
        "type": "number",
        "min": -20,
        "max": 20,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Target 3",
        "origin": "lesson-plan example",
        "values": {
          "x": 7,
          "ops": "*2,+6,/2,-x",
          "target": 3
        }
      },
      {
        "id": "p2",
        "label": "Target 5",
        "origin": "lesson-plan example",
        "values": {
          "x": 4,
          "ops": "*2,+10,/2,-x",
          "target": 5
        }
      },
      {
        "id": "p3",
        "label": "Triple then cancel",
        "origin": "generated practice",
        "values": {
          "x": -7,
          "ops": "*3,+15,/3,-x",
          "target": 5
        }
      },
      {
        "id": "p4",
        "label": "Not constant",
        "origin": "generated practice",
        "values": {
          "x": 5,
          "ops": "*3,+6,/2,-x",
          "target": 3
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH06-S03",
    "num": 3,
    "title": "Secret Date Decoder",
    "idea": "How can a friend discover a date from one number?",
    "source": "136–137, §6.2",
    "module": "CH06-L02",
    "question": "Encode 15 August (980) and decode it with a partner.",
    "expected": "100M+165+D. Subtract 165, then split into month and last two digits. 291→26 Jan; 1390→25 Dec; 1269→4 Nov; 394→29 Feb; 296→31 Jan.",
    "guard": "29 February valid only in leap years; if no year is chosen label leap-day possibility. Reject invalid decoded dates. Use fictional dates, no birthdate collection.",
    "steps": [
      "Pick 26 January.",
      "Multiply M by 5, add 6, multiply by 4, add 9, multiply by 5, add D.",
      "Decode 291.",
      "Try 1390, 1269, 394, 296."
    ],
    "controls": [
      {
        "key": "mode",
        "label": "Direction",
        "type": "select",
        "options": [
          "encode",
          "decode"
        ]
      },
      {
        "key": "month",
        "label": "Month",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "day",
        "label": "Day",
        "type": "number",
        "min": 1,
        "max": 31,
        "step": 1
      },
      {
        "key": "code",
        "label": "Encoded integer",
        "type": "text"
      },
      {
        "key": "year",
        "label": "Year (0 = unspecified)",
        "type": "select",
        "options": [
          "0",
          "2024",
          "2025",
          "2028"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "26 Jan",
        "origin": "lesson-plan example",
        "values": {
          "mode": "encode",
          "month": 1,
          "day": 26,
          "code": "291",
          "year": "0"
        }
      },
      {
        "id": "p2",
        "label": "25 Dec",
        "origin": "lesson-plan example",
        "values": {
          "mode": "encode",
          "month": 12,
          "day": 25,
          "code": "1390",
          "year": "0"
        }
      },
      {
        "id": "p3",
        "label": "Decode 1269",
        "origin": "lesson-plan example",
        "values": {
          "mode": "decode",
          "month": 11,
          "day": 4,
          "code": "1269",
          "year": "0"
        }
      },
      {
        "id": "p4",
        "label": "Decode 394",
        "origin": "lesson-plan example",
        "values": {
          "mode": "decode",
          "month": 2,
          "day": 29,
          "code": "394",
          "year": "0"
        }
      },
      {
        "id": "p5",
        "label": "Decode 296",
        "origin": "lesson-plan example",
        "values": {
          "mode": "decode",
          "month": 1,
          "day": 31,
          "code": "296",
          "year": "0"
        }
      },
      {
        "id": "p6",
        "label": "15 Aug",
        "origin": "generated practice",
        "values": {
          "mode": "encode",
          "month": 8,
          "day": 15,
          "code": "980",
          "year": "0"
        }
      }
    ],
    "answer": "980"
  },
  {
    "id": "CH06-S04",
    "num": 4,
    "title": "Design a New Date Trick",
    "idea": "Which changes to the date trick still let us decode the date?",
    "source": "137, Math Talk",
    "module": "CH06-L02",
    "question": "Build a different valid pipeline and demonstrate two decodes.",
    "expected": "For ×5,+2,×4,+3,×5,+D, result is 100M+55+D. Subtract 55 to decode.",
    "guard": "Core design must preserve month coefficient 100 and day coefficient 1; other injective encodings optional only with a justified decoder; no ambiguous date claims.",
    "steps": [
      "Inspect 100M+165+D.",
      "Change constants while keeping product of multipliers 100.",
      "Calculate new offset.",
      "Encode two dates.",
      "Decode them."
    ],
    "controls": [
      {
        "key": "month",
        "label": "Month",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "day",
        "label": "Day",
        "type": "number",
        "min": 1,
        "max": 31,
        "step": 1
      },
      {
        "key": "m1",
        "label": "First multiplier",
        "type": "number",
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "k1",
        "label": "First addend",
        "type": "number",
        "min": -10,
        "max": 20,
        "step": 1
      },
      {
        "key": "m2",
        "label": "Second multiplier",
        "type": "number",
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "k2",
        "label": "Second addend",
        "type": "number",
        "min": -10,
        "max": 20,
        "step": 1
      },
      {
        "key": "m3",
        "label": "Third multiplier",
        "type": "number",
        "min": 1,
        "max": 20,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Original",
        "origin": "lesson-plan example",
        "values": {
          "month": 1,
          "day": 26,
          "m1": 5,
          "k1": 6,
          "m2": 4,
          "k2": 9,
          "m3": 5
        }
      },
      {
        "id": "p2",
        "label": "Offset 55",
        "origin": "lesson-plan example",
        "values": {
          "month": 1,
          "day": 26,
          "m1": 5,
          "k1": 2,
          "m2": 4,
          "k2": 3,
          "m3": 5
        }
      },
      {
        "id": "p3",
        "label": "New pipeline",
        "origin": "generated practice",
        "values": {
          "month": 8,
          "day": 15,
          "m1": 2,
          "k1": 3,
          "m2": 5,
          "k2": 1,
          "m3": 10
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH06-S05",
    "num": 5,
    "title": "Build a Number Pyramid",
    "idea": "How do two neighbouring numbers produce the row above?",
    "source": "137–138, §6.3",
    "module": "CH06-L03",
    "question": "Build a 4-row pyramid starting 2,3,4,5 and find top 28.",
    "expected": "Tops 23, 8, 14, 32 respectively; each parent sums two adjacent children.",
    "guard": "Use addition only; preserve adjacency and allow zero; clarify row order.",
    "steps": [
      "Build bottom 1,9,4.",
      "Predict each sum.",
      "Reveal middle 10,13 and top 23.",
      "Try textbook starters 6,2.",
      "3,4,3.",
      "5,4,5,0."
    ],
    "controls": [
      {
        "key": "base",
        "label": "Bottom row (2–6 values)",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "1, 9, 4",
        "origin": "lesson-plan example",
        "values": {
          "base": "1,9,4"
        }
      },
      {
        "id": "p2",
        "label": "6, 2",
        "origin": "lesson-plan example",
        "values": {
          "base": "6,2"
        }
      },
      {
        "id": "p3",
        "label": "3, 4, 3",
        "origin": "lesson-plan example",
        "values": {
          "base": "3,4,3"
        }
      },
      {
        "id": "p4",
        "label": "5, 4, 5, 0",
        "origin": "lesson-plan example",
        "values": {
          "base": "5,4,5,0"
        }
      },
      {
        "id": "p5",
        "label": "Transfer challenge",
        "origin": "generated practice",
        "values": {
          "base": "2,3,4,5"
        }
      }
    ],
    "answer": "28"
  },
  {
    "id": "CH06-S06",
    "num": 6,
    "title": "Missing Pyramid Tiles – Work Backwards",
    "idea": "How do we find missing numbers when the top is known?",
    "source": "138–139, §6.3",
    "module": "CH06-L03",
    "question": "Given top 40 and bottom ends 6,10 in a 3-row pyramid, find centre 12.",
    "expected": "First bottom 1,3,3; middle 4,6. Second bottom 12,20,8; middle 32,28. Four-row bottoms 4,9,6,1; 5,14,7,2; 3,5,5,2.",
    "guard": "Validate all clues and parent equations; detect insufficient or conflicting clues; do not force a unique solution where none exists.",
    "steps": [
      "Solve top 10, left middle 4, bottom left 1.",
      "Solve top 60 and bottom ends 12,8 using a variable.",
      "Solve the three four-row grids on p.139."
    ],
    "controls": [
      {
        "key": "base",
        "label": "Your bottom row",
        "type": "text"
      },
      {
        "key": "clues",
        "label": "Clues: upward row,index,value; …",
        "type": "text"
      },
      {
        "key": "n",
        "label": "Rows",
        "type": "number",
        "min": 2,
        "max": 6,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Top 10",
        "origin": "lesson-plan example",
        "values": {
          "base": "1,0,0",
          "clues": "2,0,10;1,0,4;0,0,1",
          "n": 3
        }
      },
      {
        "id": "p2",
        "label": "Top 60",
        "origin": "lesson-plan example",
        "values": {
          "base": "12,0,8",
          "clues": "2,0,60;0,0,12;0,2,8",
          "n": 3
        }
      },
      {
        "id": "p3",
        "label": "Four rows → 50",
        "origin": "reconstructed from supplied results; not original diagram",
        "values": {
          "base": "4,0,0,1",
          "clues": "3,0,50;0,0,4;0,3,1;1,0,13",
          "n": 4
        }
      },
      {
        "id": "p4",
        "label": "Four rows → 70",
        "origin": "reconstructed from supplied results; not original diagram",
        "values": {
          "base": "5,0,0,2",
          "clues": "3,0,70;0,0,5;0,3,2;1,0,19",
          "n": 4
        }
      },
      {
        "id": "p5",
        "label": "Four rows → 35",
        "origin": "reconstructed from supplied results; not original diagram",
        "values": {
          "base": "3,0,0,2",
          "clues": "3,0,35;0,0,3;0,3,2;1,0,8",
          "n": 4
        }
      },
      {
        "id": "p6",
        "label": "Challenge top 40",
        "origin": "generated practice",
        "values": {
          "base": "6,0,10",
          "clues": "2,0,40;0,0,6;0,2,10",
          "n": 3
        }
      },
      {
        "id": "p7",
        "label": "Custom / insufficient clues",
        "origin": "generated practice",
        "values": {
          "base": "0,0,0",
          "clues": "2,0,10",
          "n": 3
        }
      }
    ],
    "answer": "12"
  },
  {
    "id": "CH06-S07",
    "num": 7,
    "title": "Symbolic Pyramid – Discover the Top Formula",
    "idea": "Can the top be calculated without filling every tile?",
    "source": "139–140, §6.3 Figure it Out Q1–3",
    "module": "CH06-L04",
    "question": "Find top for bottom 1,2,3,4,5 using weights 1,4,6,4,1 (48).",
    "expected": "Q1 tops 38,32,63; Q3 tops 141,124,56. Interior values contribute repeatedly; weights are 1,3,3,1 for four rows.",
    "guard": "Binomial coefficients are developer/extension terminology; use repeated addition for Grade 8. Avoid conflating number of rows with index of coefficient row.",
    "steps": [
      "Build a+b.",
      "Expand a+2b+c.",
      "Build four rows.",
      "Predict a+3b+3c+d.",
      "Solve the six printed numerical cases."
    ],
    "controls": [
      {
        "key": "base",
        "label": "Bottom row (2–6 values)",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Three rows",
        "origin": "lesson-plan example",
        "values": {
          "base": "1,9,4"
        }
      },
      {
        "id": "p2",
        "label": "Four symbolic terms",
        "origin": "generated practice",
        "values": {
          "base": "1,2,3,4"
        }
      },
      {
        "id": "p3",
        "label": "Five terms",
        "origin": "generated practice",
        "values": {
          "base": "1,2,3,4,5"
        }
      }
    ],
    "answer": "48"
  },
  {
    "id": "CH06-S08",
    "num": 8,
    "title": "Virahāṅka-Fibonacci Pyramid",
    "idea": "Why do Fibonacci numbers appear throughout a special number pyramid?",
    "source": "140, Figure it Out Q4–6",
    "module": "CH06-L04",
    "question": "Predict the 5-row top (55) and verify.",
    "expected": "Define V1=1,V2=2. Row after k upward steps begins at V(1+2k); top V(2n−1). n=3→8; n=4→21; n=29→591286729879.",
    "guard": "Use exact integers, BigInt for large n; explicitly distinguish V indexing from conventional F1=F2=1. Do not require drawing all 29 rows by hand.",
    "steps": [
      "Generate 1,2,3,5,….",
      "Build 3- and 4-row pyramids.",
      "Inspect each successive row.",
      "Predict 29-row top.",
      "Generalise."
    ],
    "controls": [
      {
        "key": "n",
        "label": "Number of rows",
        "type": "number",
        "min": 2,
        "max": 50,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Tile display",
        "type": "select",
        "options": [
          "values",
          "indices"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "3 rows",
        "origin": "lesson-plan example",
        "values": {
          "n": 3,
          "mode": "values"
        }
      },
      {
        "id": "p2",
        "label": "4 rows",
        "origin": "lesson-plan example",
        "values": {
          "n": 4,
          "mode": "values"
        }
      },
      {
        "id": "p3",
        "label": "29 rows",
        "origin": "lesson-plan example",
        "values": {
          "n": 29,
          "mode": "indices"
        }
      },
      {
        "id": "p4",
        "label": "5 rows",
        "origin": "generated practice",
        "values": {
          "n": 5,
          "mode": "values"
        }
      }
    ],
    "answer": "55"
  },
  {
    "id": "CH06-S09",
    "num": 9,
    "title": "Calendar Magic – 2×2 Sum Decoder",
    "idea": "Can a block of four calendar dates be recovered from its sum?",
    "source": "141, §6.4",
    "module": "CH06-L05",
    "question": "Decode sum 72 in the August 2025 grid (14,15,21,22).",
    "expected": "Sum=4a+16; sum 36 gives a=5 and dates 5,6,12,13.",
    "guard": "Reject blocks that cross blank cells or week boundaries. Use actual date-grid geometry, not arbitrary consecutive integers.",
    "steps": [
      "Select 6,7,13,14.",
      "Compute 40.",
      "Express in a.",
      "Decode sum 36.",
      "Check four dates."
    ],
    "controls": [
      {
        "key": "month",
        "label": "Month",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "year",
        "label": "Calendar year",
        "type": "number",
        "min": 2000,
        "max": 2099,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Direction",
        "type": "select",
        "options": [
          "select",
          "decode"
        ]
      },
      {
        "key": "anchor",
        "label": "Top-left day",
        "type": "number",
        "min": 1,
        "max": 31,
        "step": 1
      },
      {
        "key": "total",
        "label": "Target sum",
        "type": "number",
        "min": 4,
        "max": 124,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Sum 40",
        "origin": "lesson-plan example",
        "values": {
          "month": 8,
          "year": 2025,
          "mode": "select",
          "anchor": 6,
          "total": 40
        }
      },
      {
        "id": "p2",
        "label": "Decode 36",
        "origin": "lesson-plan example",
        "values": {
          "month": 8,
          "year": 2025,
          "mode": "decode",
          "anchor": 5,
          "total": 36
        }
      },
      {
        "id": "p3",
        "label": "Decode 72",
        "origin": "lesson-plan example",
        "values": {
          "month": 8,
          "year": 2025,
          "mode": "decode",
          "anchor": 14,
          "total": 72
        }
      }
    ],
    "answer": "14;15;21;22"
  },
  {
    "id": "CH06-S10",
    "num": 10,
    "title": "Invent a Grid Sum Trick",
    "idea": "How does the shape of a grid change its sum formula?",
    "source": "142, Calendar Magic Math Talk",
    "module": "CH06-L05",
    "question": "Create a 1×3 horizontal calendar trick (3a+3) and decode sum 42 (13,14,15 if valid placement).",
    "expected": "3×3 calendar sum=9a+72 (a top-left); any fixed mask of m offsets has sum ma+sum(offsets).",
    "guard": "Use valid positions only; define anchor consistently; for disconnected shapes require same mask on translation; distinguish calendar stride 7 from number-grid stride 10.",
    "steps": [
      "Choose a 3×3 calendar block.",
      "Label offsets.",
      "Sum.",
      "Shift right and down.",
      "Construct a cross on a ten-column grid."
    ],
    "controls": [
      {
        "key": "grid",
        "label": "Grid type",
        "type": "select",
        "options": [
          "calendar",
          "number grid"
        ]
      },
      {
        "key": "month",
        "label": "Month",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "year",
        "label": "Calendar year",
        "type": "number",
        "min": 2000,
        "max": 2099,
        "step": 1
      },
      {
        "key": "mask",
        "label": "Offsets: row,col; …",
        "type": "text"
      },
      {
        "key": "anchor",
        "label": "Anchor value",
        "type": "number",
        "min": 1,
        "max": 100,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Direction",
        "type": "select",
        "options": [
          "select",
          "decode"
        ]
      },
      {
        "key": "total",
        "label": "Target sum",
        "type": "number",
        "min": 1,
        "max": 1000,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "3 × 3 calendar",
        "origin": "lesson-plan example",
        "values": {
          "grid": "calendar",
          "month": 8,
          "year": 2025,
          "mask": "0,0;0,1;0,2;1,0;1,1;1,2;2,0;2,1;2,2",
          "anchor": 5,
          "mode": "select",
          "total": 117
        }
      },
      {
        "id": "p2",
        "label": "Horizontal three",
        "origin": "generated practice",
        "values": {
          "grid": "calendar",
          "month": 8,
          "year": 2025,
          "mask": "0,0;0,1;0,2",
          "anchor": 13,
          "mode": "decode",
          "total": 42
        }
      },
      {
        "id": "p3",
        "label": "Cross, stride 10",
        "origin": "generated practice",
        "values": {
          "grid": "number grid",
          "month": 8,
          "year": 2025,
          "mask": "0,0;-1,0;1,0;0,-1;0,1",
          "anchor": 25,
          "mode": "select",
          "total": 125
        }
      }
    ],
    "answer": "13;14;15"
  },
  {
    "id": "CH06-S11",
    "num": 11,
    "title": "Algebra Grids – Shapes as Unknowns",
    "idea": "How can row totals reveal the numbers hidden behind shapes?",
    "source": "142, Algebra Grids",
    "module": "CH06-L06",
    "question": "Create a two-shape grid whose unknowns are 6 and 8, then exchange with a partner.",
    "expected": "Example square=9, circle=5. Left practice square=11, circle=5, final row=21. Right practice circle=4, diamond=7; final row=15; column totals 18,15,15; grand total 48 if required.",
    "guard": "Same shape means same value within one grid, not across grids. Accept exact algebra; flag underdetermined/inconsistent generated systems.",
    "steps": [
      "Solve 3 squares=27 and 2 circles+square=19.",
      "Solve left and right practice grids.",
      "Verify every total."
    ],
    "controls": [
      {
        "key": "grid",
        "label": "Grid rows: A/B tokens separated by commas; rows by ;",
        "type": "text"
      },
      {
        "key": "totals",
        "label": "Known row totals (comma-separated)",
        "type": "text"
      },
      {
        "key": "a",
        "label": "Trial A",
        "type": "text"
      },
      {
        "key": "b",
        "label": "Trial B",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Squares / circles",
        "origin": "reconstructed from supplied results; not original diagram",
        "values": {
          "grid": "A,A,A;B,B,A",
          "totals": "27,19",
          "a": "0",
          "b": "0"
        }
      },
      {
        "id": "p2",
        "label": "Left practice",
        "origin": "reconstructed from supplied results; not original diagram",
        "values": {
          "grid": "A,A,A;B,B,A;A,B,B",
          "totals": "33,21,21",
          "a": "0",
          "b": "0"
        }
      },
      {
        "id": "p3",
        "label": "Right practice",
        "origin": "reconstructed from supplied results; not original diagram",
        "values": {
          "grid": "B,A,A;A,B,B;B,A,A",
          "totals": "15,18,15",
          "a": "0",
          "b": "0"
        }
      },
      {
        "id": "p4",
        "label": "Design 6 and 8",
        "origin": "generated practice",
        "values": {
          "grid": "A,A,B;A,B,B",
          "totals": "20,22",
          "a": "6",
          "b": "8"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH06-S12",
    "num": 12,
    "title": "Largest Product – Digit Arrangement Lab",
    "idea": "Which arrangement of three digits maximises a two-digit by one-digit product?",
    "source": "142–144, §6.5, Figure it Out Q1–2",
    "module": "CH06-L07",
    "question": "Find max for digits 2,6,8 (62×8=496).",
    "expected": "32×5=160 beats 52×3=156. Q1 31×7=217; Q2 53×9=477.",
    "guard": "Each digit used once; positive distinct digits in core mode; no leading zero. If extensions allow repeated digits or zero handle ties explicitly.",
    "steps": [
      "Try 2,3,5.",
      "List all six arrangements.",
      "Group by multiplier.",
      "Compare maxima.",
      "Try 1,3,7 and 3,5,9."
    ],
    "controls": [
      {
        "key": "a",
        "label": "Digit A",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "b",
        "label": "Digit B",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "c",
        "label": "Digit C",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "choice",
        "label": "Arrangement index",
        "type": "number",
        "min": 1,
        "max": 6,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "2, 3, 5",
        "origin": "lesson-plan example",
        "values": {
          "a": 2,
          "b": 3,
          "c": 5,
          "choice": 1
        }
      },
      {
        "id": "p2",
        "label": "1, 3, 7",
        "origin": "lesson-plan example",
        "values": {
          "a": 1,
          "b": 3,
          "c": 7,
          "choice": 1
        }
      },
      {
        "id": "p3",
        "label": "3, 5, 9",
        "origin": "lesson-plan example",
        "values": {
          "a": 3,
          "b": 5,
          "c": 9,
          "choice": 1
        }
      },
      {
        "id": "p4",
        "label": "2, 6, 8",
        "origin": "generated practice",
        "values": {
          "a": 2,
          "b": 6,
          "c": 8,
          "choice": 1
        }
      },
      {
        "id": "p5",
        "label": "Zero (extension)",
        "origin": "generated practice",
        "values": {
          "a": 0,
          "b": 3,
          "c": 5,
          "choice": 1
        }
      },
      {
        "id": "p6",
        "label": "Repeated (extension)",
        "origin": "generated practice",
        "values": {
          "a": 2,
          "b": 2,
          "c": 5,
          "choice": 1
        }
      }
    ],
    "answer": "496"
  },
  {
    "id": "CH06-S13",
    "num": 13,
    "title": "Prove the Largest Product Rule",
    "idea": "Why does choosing the largest digit as multiplier always work for distinct positive digits?",
    "source": "143–144, §6.5",
    "module": "CH06-L07",
    "question": "Explain why the rule still gives a maximum but may tie if p=0 (extension).",
    "expected": "First comparison difference=10r(q−p)>0. Final difference=p(r−q)>0; maximum is (10q+p)r.",
    "guard": "Do not mistake concatenation qp for multiplication q×p; use 10q+p. Strict proof assumes 0<p<q<r≤9.",
    "steps": [
      "Eliminate reversed multiplicands.",
      "Compare (10r+q)p to (10r+p)q.",
      "Compare (10r+p)q to (10q+p)r.",
      "Derive rule."
    ],
    "controls": [
      {
        "key": "a",
        "label": "Digit A",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "b",
        "label": "Digit B",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "c",
        "label": "Digit C",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "choice",
        "label": "Arrangement index",
        "type": "number",
        "min": 1,
        "max": 6,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "2, 3, 5",
        "origin": "lesson-plan example",
        "values": {
          "a": 2,
          "b": 3,
          "c": 5,
          "choice": 1
        }
      },
      {
        "id": "p2",
        "label": "1, 3, 7",
        "origin": "lesson-plan example",
        "values": {
          "a": 1,
          "b": 3,
          "c": 7,
          "choice": 1
        }
      },
      {
        "id": "p3",
        "label": "3, 5, 9",
        "origin": "lesson-plan example",
        "values": {
          "a": 3,
          "b": 5,
          "c": 9,
          "choice": 1
        }
      },
      {
        "id": "p4",
        "label": "2, 6, 8",
        "origin": "generated practice",
        "values": {
          "a": 2,
          "b": 6,
          "c": 8,
          "choice": 1
        }
      },
      {
        "id": "p5",
        "label": "Zero (extension)",
        "origin": "generated practice",
        "values": {
          "a": 0,
          "b": 3,
          "c": 5,
          "choice": 1
        }
      },
      {
        "id": "p6",
        "label": "Repeated (extension)",
        "origin": "generated practice",
        "values": {
          "a": 2,
          "b": 2,
          "c": 5,
          "choice": 1
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH06-S14",
    "num": 14,
    "title": "Reverse the Digits – Difference Divisible by 9",
    "idea": "Why is a two-digit number minus its reverse divisible by 9?",
    "source": "144–145, §6.6 Q1",
    "module": "CH06-L08",
    "question": "Use 82 and 28; predict difference 54 and quotient 6.",
    "expected": "Absolute difference=9|a−b|; quotient=|a−b|, remainder 0.",
    "guard": "Allow negative signed difference only with explicit convention; core both digits nonzero and distinct; leading-zero extension labelled.",
    "steps": [
      "Try 47 and 74.",
      "Subtract.",
      "Divide by 9.",
      "Reverse order.",
      "Test other digits."
    ],
    "controls": [
      {
        "key": "a",
        "label": "Tens digit",
        "type": "number",
        "min": 1,
        "max": 9,
        "step": 1
      },
      {
        "key": "b",
        "label": "Ones digit",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Difference convention",
        "type": "select",
        "options": [
          "absolute",
          "signed"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "47 and 74",
        "origin": "lesson-plan example",
        "values": {
          "a": 4,
          "b": 7,
          "mode": "absolute"
        }
      },
      {
        "id": "p2",
        "label": "Signed difference",
        "origin": "generated practice",
        "values": {
          "a": 4,
          "b": 7,
          "mode": "signed"
        }
      },
      {
        "id": "p3",
        "label": "82 and 28",
        "origin": "generated practice",
        "values": {
          "a": 8,
          "b": 2,
          "mode": "absolute"
        }
      },
      {
        "id": "p4",
        "label": "Zero extension",
        "origin": "generated practice",
        "values": {
          "a": 8,
          "b": 0,
          "mode": "absolute"
        }
      }
    ],
    "answer": "54;6"
  },
  {
    "id": "CH06-S15",
    "num": 15,
    "title": "Reverse and Add – Divisibility by 11",
    "idea": "Why is the sum of a number and its reverse always a multiple of 11?",
    "source": "145, Figure it Out Q2",
    "module": "CH06-L08",
    "question": "For 76 predict sum 143 and quotient 13.",
    "expected": "(10a+b)+(10b+a)=11(a+b). Quotient equals digit sum.",
    "guard": "Reversed value can have fewer digits if zero is allowed; preserve arithmetic identity; do not confuse quotient with digit difference.",
    "steps": [
      "Try 31,28,12.",
      "Reverse and add.",
      "Inspect tens and ones contributions.",
      "Generalise."
    ],
    "controls": [
      {
        "key": "a",
        "label": "Tens digit",
        "type": "number",
        "min": 1,
        "max": 9,
        "step": 1
      },
      {
        "key": "b",
        "label": "Ones digit",
        "type": "number",
        "min": 0,
        "max": 9,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "31",
        "origin": "lesson-plan example",
        "values": {
          "a": 3,
          "b": 1
        }
      },
      {
        "id": "p2",
        "label": "28",
        "origin": "lesson-plan example",
        "values": {
          "a": 2,
          "b": 8
        }
      },
      {
        "id": "p3",
        "label": "12",
        "origin": "lesson-plan example",
        "values": {
          "a": 1,
          "b": 2
        }
      },
      {
        "id": "p4",
        "label": "76",
        "origin": "generated practice",
        "values": {
          "a": 7,
          "b": 6
        }
      }
    ],
    "answer": "143;13"
  },
  {
    "id": "CH06-S16",
    "num": 16,
    "title": "Cycle Three Digits – Multiples of 37",
    "idea": "Why is the sum of cyclic rotations divisible by 37 and 3?",
    "source": "145, Figure it Out Q3",
    "module": "CH06-L09",
    "question": "Use 258,582,825: sum 1665, quotient by 37=45.",
    "expected": "Sum=111(a+b+c)=3×37×(a+b+c); 123+231+312=666.",
    "guard": "Core use all nonzero digits to preserve 3-digit rotations. If zeros allowed, show padding but calculate numerical value.",
    "steps": [
      "Choose 123.",
      "Rotate to 231,312.",
      "Sum.",
      "Divide by 37 and 3.",
      "Test another example.",
      "Reveal symbolic sum."
    ],
    "controls": [
      {
        "key": "a",
        "label": "Hundreds",
        "type": "number",
        "min": 1,
        "max": 9,
        "step": 1
      },
      {
        "key": "b",
        "label": "Tens",
        "type": "number",
        "min": 1,
        "max": 9,
        "step": 1
      },
      {
        "key": "c",
        "label": "Ones",
        "type": "number",
        "min": 1,
        "max": 9,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "123",
        "origin": "lesson-plan example",
        "values": {
          "a": 1,
          "b": 2,
          "c": 3
        }
      },
      {
        "id": "p2",
        "label": "258",
        "origin": "generated practice",
        "values": {
          "a": 2,
          "b": 5,
          "c": 8
        }
      },
      {
        "id": "p3",
        "label": "739",
        "origin": "generated practice",
        "values": {
          "a": 7,
          "b": 3,
          "c": 9
        }
      }
    ],
    "answer": "1665;45"
  },
  {
    "id": "CH06-S17",
    "num": 17,
    "title": "Repeat Three Digits – The 7, 11, 13 Trick",
    "idea": "Why does dividing abcabc by 7, 11 and 13 recover abc?",
    "source": "145, Figure it Out Q4",
    "module": "CH06-L09",
    "question": "Start with 406; recover 406 from 406406.",
    "expected": "abcabc=1001N and 7×11×13=1001; final value N.",
    "guard": "N integer 100–999; preserve zeros within the block; exact division; no truncation.",
    "steps": [
      "Choose 123.",
      "Repeat to 123123.",
      "Divide by 7,11,13.",
      "Try another.",
      "Explain 1001."
    ],
    "controls": [
      {
        "key": "n",
        "label": "Three-digit block",
        "type": "number",
        "min": 100,
        "max": 999,
        "step": 1
      },
      {
        "key": "order",
        "label": "Division order",
        "type": "select",
        "options": [
          "7,11,13",
          "13,7,11",
          "11,13,7",
          "7,13,11",
          "11,7,13",
          "13,11,7"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "123",
        "origin": "lesson-plan example",
        "values": {
          "n": 123,
          "order": "7,11,13"
        }
      },
      {
        "id": "p2",
        "label": "406",
        "origin": "generated practice",
        "values": {
          "n": 406,
          "order": "13,7,11"
        }
      }
    ],
    "answer": "406"
  },
  {
    "id": "CH06-S18",
    "num": 18,
    "title": "Three Shrines – Flower Doubling Puzzle",
    "idea": "How can equal offerings be made after three successive doublings?",
    "source": "145–146, Figure it Out Q5",
    "module": "CH06-L10",
    "question": "Find a solution with 21 initial flowers (24 offered each time).",
    "expected": "Final=8x−7q=0. Positive integer solutions x=7k, q=8k. Minimum 7 flowers initially, 8 at each shrine; remaining 6,4,0.",
    "guard": "The source does not request smallest solution, so accept all positive integer multiples; reject negative intermediate inventories and fractional flowers.",
    "steps": [
      "Predict x,q.",
      "Double and remove q at each shrine.",
      "Target zero.",
      "Reverse from zero.",
      "Compare different valid pairs."
    ],
    "controls": [
      {
        "key": "x",
        "label": "Initial flowers",
        "type": "number",
        "min": 1,
        "max": 100,
        "step": 1
      },
      {
        "key": "fee",
        "label": "Offering each shrine",
        "type": "number",
        "min": 1,
        "max": 120,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Smallest solution",
        "origin": "lesson-plan example",
        "values": {
          "x": 7,
          "fee": 8
        }
      },
      {
        "id": "p2",
        "label": "Double solution",
        "origin": "generated practice",
        "values": {
          "x": 14,
          "fee": 16
        }
      },
      {
        "id": "p3",
        "label": "Triple solution",
        "origin": "generated practice",
        "values": {
          "x": 21,
          "fee": 24
        }
      },
      {
        "id": "p4",
        "label": "Not enough",
        "origin": "generated practice",
        "values": {
          "x": 5,
          "fee": 8
        }
      }
    ],
    "answer": "24"
  },
  {
    "id": "CH06-S19",
    "num": 19,
    "title": "Farm Animals – Heads and Legs",
    "idea": "How can two totals identify counts of two kinds of animals?",
    "source": "146, Figure it Out Q6",
    "module": "CH06-L11",
    "question": "For 30 heads and 84 legs, find 12 horses and 18 hens.",
    "expected": "20 horses,35 hens; 20×4+35×2=150.",
    "guard": "Counts nonnegative integers; feasible totals even and between 2H and 4H; no fractional animals.",
    "steps": [
      "Start with 55 hens and 110 legs.",
      "Replace hens with horses.",
      "Each replacement adds two legs.",
      "Reach 150.",
      "Verify using equations."
    ],
    "controls": [
      {
        "key": "h",
        "label": "Heads",
        "type": "number",
        "min": 1,
        "max": 100,
        "step": 1
      },
      {
        "key": "l",
        "label": "Target legs",
        "type": "number",
        "min": 2,
        "max": 400,
        "step": 1
      },
      {
        "key": "trial",
        "label": "Trial horse count",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "55 heads / 150 legs",
        "origin": "lesson-plan example",
        "values": {
          "h": 55,
          "l": 150,
          "trial": 0
        }
      },
      {
        "id": "p2",
        "label": "30 heads / 84 legs",
        "origin": "generated practice",
        "values": {
          "h": 30,
          "l": 84,
          "trial": 12
        }
      },
      {
        "id": "p3",
        "label": "Impossible odd total",
        "origin": "generated practice",
        "values": {
          "h": 30,
          "l": 85,
          "trial": 0
        }
      }
    ],
    "answer": "12;18"
  },
  {
    "id": "CH06-S20",
    "num": 20,
    "title": "Age Ratio Timeline",
    "idea": "Why does adding the same number of years change an age ratio?",
    "source": "146, Figure it Out Q7",
    "module": "CH06-L11",
    "question": "Test a fictional pair currently 8 and 40; find when ratio becomes 3 (8 years).",
    "expected": "x=6; mother=30. After 6 years: 12 and 36.",
    "guard": "Fictional ages; no personal data. Model only positive ages; warn if parameters do not yield a unique valid age.",
    "steps": [
      "Predict.",
      "Build x and 5x.",
      "Move six years forward.",
      "Compare 5x+6 and 3(x+6).",
      "Solve."
    ],
    "controls": [
      {
        "key": "r",
        "label": "Present mother/daughter ratio",
        "type": "number",
        "min": 2,
        "max": 10,
        "step": 1
      },
      {
        "key": "s",
        "label": "Future ratio",
        "type": "number",
        "min": 2,
        "max": 10,
        "step": 1
      },
      {
        "key": "t",
        "label": "Years forward",
        "type": "number",
        "min": 0,
        "max": 30,
        "step": 1
      },
      {
        "key": "trial",
        "label": "Trial daughter age",
        "type": "number",
        "min": 1,
        "max": 30,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Source 5 → 3",
        "origin": "lesson-plan example",
        "values": {
          "r": 5,
          "s": 3,
          "t": 6,
          "trial": 6
        }
      },
      {
        "id": "p2",
        "label": "8 and 40",
        "origin": "generated practice",
        "values": {
          "r": 5,
          "s": 3,
          "t": 8,
          "trial": 8
        }
      },
      {
        "id": "p3",
        "label": "Same ratio",
        "origin": "generated practice",
        "values": {
          "r": 5,
          "s": 5,
          "t": 6,
          "trial": 6
        }
      }
    ],
    "answer": "8"
  },
  {
    "id": "CH06-S21",
    "num": 21,
    "title": "Cowherds – Equalise by Transfer",
    "idea": "How can transferring a few cows make two unequal herds equal?",
    "source": "146, Figure it Out Q8",
    "module": "CH06-L11",
    "question": "If Naina transfers 5 instead, find original herds 10 and 20.",
    "expected": "Gauri=6, Naina=12; final 9 each, total 18.",
    "guard": "Conserve animals; transfer cannot exceed donor stock; integer nonnegative counts; show direction of transfer.",
    "steps": [
      "Start with x and 2x.",
      "Transfer three from Naina to Gauri.",
      "Compare x+3 and 2x−3.",
      "Solve and verify."
    ],
    "controls": [
      {
        "key": "r",
        "label": "Larger/smaller ratio",
        "type": "number",
        "min": 2,
        "max": 6,
        "step": 1
      },
      {
        "key": "t",
        "label": "Transfer from larger",
        "type": "number",
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "trial",
        "label": "Trial smaller herd",
        "type": "number",
        "min": 1,
        "max": 50,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Transfer 3",
        "origin": "lesson-plan example",
        "values": {
          "r": 2,
          "t": 3,
          "trial": 6
        }
      },
      {
        "id": "p2",
        "label": "Transfer 5",
        "origin": "generated practice",
        "values": {
          "r": 2,
          "t": 5,
          "trial": 10
        }
      },
      {
        "id": "p3",
        "label": "No whole solution",
        "origin": "generated practice",
        "values": {
          "r": 4,
          "t": 2,
          "trial": 3
        }
      }
    ],
    "answer": "10;20"
  },
  {
    "id": "CH06-S22",
    "num": 22,
    "title": "Dosa Cart – Profit and Target Planner",
    "idea": "How do fixed expenses and per-item costs affect selling price and quantity?",
    "source": "146, Figure it Out Q9",
    "module": "CH06-L12",
    "question": "At price ₹60, find minimum sales for ₹2000 target (140).",
    "expected": "Profit=(p−10)q−5000. At q=100, p=₹80. At p=₹50, q=175.",
    "guard": "Illustrative prices only; require p>unit cost for positive target with nonnegative rent; round minimum count up, distinguish exact target; no purchasing advice.",
    "steps": [
      "Use rent ₹5000, cost ₹10, target ₹2000.",
      "Set 100 sales and solve price.",
      "Set price ₹50 and solve quantity.",
      "Compare both."
    ],
    "controls": [
      {
        "key": "F",
        "label": "Rent (₹)",
        "type": "number",
        "min": 0,
        "max": 10000,
        "step": 100
      },
      {
        "key": "v",
        "label": "Unit cost (₹)",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 1
      },
      {
        "key": "p",
        "label": "Sale price (₹)",
        "type": "number",
        "min": 0,
        "max": 200,
        "step": 1
      },
      {
        "key": "q",
        "label": "Sales count",
        "type": "number",
        "min": 0,
        "max": 300,
        "step": 1
      },
      {
        "key": "target",
        "label": "Target profit (₹)",
        "type": "number",
        "min": 0,
        "max": 10000,
        "step": 100
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Find price",
        "origin": "lesson-plan example",
        "values": {
          "F": 5000,
          "v": 10,
          "p": 80,
          "q": 100,
          "target": 2000
        }
      },
      {
        "id": "p2",
        "label": "Find quantity",
        "origin": "lesson-plan example",
        "values": {
          "F": 5000,
          "v": 10,
          "p": 50,
          "q": 175,
          "target": 2000
        }
      },
      {
        "id": "p3",
        "label": "Price ₹60",
        "origin": "generated practice",
        "values": {
          "F": 5000,
          "v": 10,
          "p": 60,
          "q": 140,
          "target": 2000
        }
      },
      {
        "id": "p4",
        "label": "Zero margin",
        "origin": "generated practice",
        "values": {
          "F": 5000,
          "v": 10,
          "p": 10,
          "q": 100,
          "target": 2000
        }
      }
    ],
    "answer": "140"
  },
  {
    "id": "CH06-S23",
    "num": 23,
    "title": "Odd Number Fractions – Why Always One Third?",
    "idea": "Why do these fractions all simplify to 1/3?",
    "source": "146, Figure it Out Q10",
    "module": "CH06-L13",
    "question": "For n=5, verify 25/75=1/3.",
    "expected": "Numerator n²; denominator (2n)²−n²=3n²; ratio=1/3 for n≥1.",
    "guard": "The denominator contains the next n odd numbers, not the same first n; n=0 invalid. Use integer arithmetic.",
    "steps": [
      "Evaluate 1/3, (1+3)/(5+7), (1+3+5)/(7+9+11).",
      "Build n=4.",
      "Compare area of n×n and 2n×2n squares."
    ],
    "controls": [
      {
        "key": "n",
        "label": "Number of odd terms",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "One term",
        "origin": "lesson-plan example",
        "values": {
          "n": 1
        }
      },
      {
        "id": "p2",
        "label": "Two terms",
        "origin": "lesson-plan example",
        "values": {
          "n": 2
        }
      },
      {
        "id": "p3",
        "label": "Three terms",
        "origin": "lesson-plan example",
        "values": {
          "n": 3
        }
      },
      {
        "id": "p4",
        "label": "Five terms",
        "origin": "generated practice",
        "values": {
          "n": 5
        }
      }
    ],
    "answer": "1/3"
  },
  {
    "id": "CH06-S24",
    "num": 24,
    "title": "Karim and the Genie – Doubling and Fees",
    "idea": "When does repeated doubling followed by a fixed payment grow or drain money?",
    "source": "147, Figure it Out Q11",
    "module": "CH06-L10",
    "question": "Start with 14 coins; find a fixed fee to empty exactly after 3 rounds (16).",
    "expected": "7→6→4→0 for fee 8. Fee less than initial 7 grows balance (integer fee≤6); fee 7 preserves it. After n rounds balance=2^n x−(2^n−1)f. Exact emptying after n requires f=2^n x/(2^n−1), feasible only for integer fee and nonnegative intermediate balances.",
    "guard": "Fee is paid after doubling; stop if payment exceeds available coins. Distinguish exact depletion, inability to pay, and one-round fee 2x; no gambling or real-money transaction.",
    "steps": [
      "Reconstruct three rounds with fee 8.",
      "Reverse from 0.",
      "Compare fees 6,7,8.",
      "Investigate fee that empties an arbitrary starting balance after specified rounds."
    ],
    "controls": [
      {
        "key": "x",
        "label": "Initial coins",
        "type": "number",
        "min": 1,
        "max": 100,
        "step": 1
      },
      {
        "key": "fee",
        "label": "Fixed fee",
        "type": "number",
        "min": 0,
        "max": 200,
        "step": 1
      },
      {
        "key": "rounds",
        "label": "Rounds",
        "type": "number",
        "min": 1,
        "max": 8,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Empty in three",
        "origin": "lesson-plan example",
        "values": {
          "x": 7,
          "fee": 8,
          "rounds": 3
        }
      },
      {
        "id": "p2",
        "label": "Growth",
        "origin": "lesson-plan example",
        "values": {
          "x": 7,
          "fee": 6,
          "rounds": 3
        }
      },
      {
        "id": "p3",
        "label": "Unchanged",
        "origin": "generated practice",
        "values": {
          "x": 7,
          "fee": 7,
          "rounds": 3
        }
      },
      {
        "id": "p4",
        "label": "14 coins",
        "origin": "generated practice",
        "values": {
          "x": 14,
          "fee": 16,
          "rounds": 3
        }
      },
      {
        "id": "p5",
        "label": "Cannot pay",
        "origin": "generated practice",
        "values": {
          "x": 7,
          "fee": 12,
          "rounds": 3
        }
      }
    ],
    "answer": "16"
  }
];
export function getInitialState(a,id=a.presets[0].id){const p=a.presets.find(p=>p.id===id);if(!p)throw Error("Unknown preset");return {preset:id,values:{...p.values},step:0,edited:false};}
