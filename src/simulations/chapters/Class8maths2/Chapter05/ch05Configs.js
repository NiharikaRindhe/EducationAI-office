export const MODULES = [
  {
    "id": "CH05-L01",
    "title": "Mean as Balance and Change",
    "activities": [
      "CH05-S01",
      "CH05-S02"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L02",
    "title": "Unchanged Mean and Transformations",
    "activities": [
      "CH05-S03",
      "CH05-S04"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L03",
    "title": "Median and Missing Median",
    "activities": [
      "CH05-S05",
      "CH05-S11"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L04",
    "title": "Missing Values and Corrected Means",
    "activities": [
      "CH05-S06"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L05",
    "title": "Frequency Data and Trials",
    "activities": [
      "CH05-S07"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L06",
    "title": "Spreadsheet Marks Workshop",
    "activities": [
      "CH05-S08"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L07",
    "title": "Target Data and Mean Grid",
    "activities": [
      "CH05-S09",
      "CH05-S10"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L08",
    "title": "Statistical Claim Reasoning",
    "activities": [
      "CH05-S12"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L09",
    "title": "Line Graph Foundations and Space Trends",
    "activities": [
      "CH05-S13",
      "CH05-S14"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L10",
    "title": "Seasonal Rain and Shop Activity",
    "activities": [
      "CH05-S15",
      "CH05-S16"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L11",
    "title": "Graph-to-Table and Monthly Totals",
    "activities": [
      "CH05-S17",
      "CH05-S18"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L12",
    "title": "Infographics and Activity Strips",
    "activities": [
      "CH05-S19",
      "CH05-S20"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L13",
    "title": "Age Trends and Averages",
    "activities": [
      "CH05-S21",
      "CH05-S24"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L14",
    "title": "Long-term Price and Lighting Trends",
    "activities": [
      "CH05-S22",
      "CH05-S23"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L15",
    "title": "Data Collection Projects",
    "activities": [
      "CH05-S25"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L16",
    "title": "Sun and Moon Time Graphs",
    "activities": [
      "CH05-S26",
      "CH05-S27"
    ],
    "status": "Core"
  },
  {
    "id": "CH05-L17",
    "title": "Game of Hex",
    "activities": [
      "CH05-S28"
    ],
    "status": "Extension"
  }
];
export const ACTIVITIES = [
  {
    "id": "CH05-S01",
    "num": 1,
    "title": "Mean Balance Beam and Dot Plot",
    "idea": "Where is the balance point of a collection of numbers?",
    "source": "103–105; 128 Q7",
    "module": "CH05-L01",
    "expected": "Mean of 3,7 is 5; mean of 10,10,11,17 is 12; left distances 2+2+1 and right distance 5; midpoint of extremes is 13.5, not the mean.",
    "question": "Balance 2,4,9 at 5; explain why midpoint of endpoints fails.",
    "guard": "Each dot is one observation; allow negative and fractional positions; use exact sums; empty data have no mean.",
    "steps": [
      "Place 3 and 7.",
      "Predict centre.",
      "Move fulcrum to 5.",
      "Try 10,10,11,17.",
      "Compare midpoint of extremes with mean.",
      "Balance distance sums."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Observations",
        "type": "text"
      },
      {
        "key": "centre",
        "label": "Fulcrum",
        "type": "number",
        "min": -100,
        "max": 100,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Two dots",
        "origin": "Lesson-plan values",
        "values": {
          "data": "3,7",
          "centre": 5
        }
      },
      {
        "id": "p2",
        "label": "Four dots",
        "origin": "Lesson-plan values",
        "values": {
          "data": "10,10,11,17",
          "centre": 12
        }
      },
      {
        "id": "p3",
        "label": "Midpoint trap",
        "origin": "Lesson-plan values",
        "values": {
          "data": "10,10,11,17",
          "centre": 13.5
        }
      },
      {
        "id": "p4",
        "label": "Challenge",
        "origin": "Lesson-plan values",
        "values": {
          "data": "2,4,9",
          "centre": 5
        }
      }
    ],
    "answer": "5"
  },
  {
    "id": "CH05-S02",
    "num": 2,
    "title": "Add or Remove a Dot – Mean Changes",
    "idea": "What happens when a new value is above, below or at the mean?",
    "source": "105–106; 128 Q6,8",
    "module": "CH05-L01",
    "expected": "Adding 10 gives 7; adding 2 gives 5; adding 6 leaves 6; removing 8 gives 5, removing 4 gives 7.",
    "question": "Start with mean 10 and 4 values; add 20 and predict 12.",
    "guard": "Removing the last value gives undefined mean; use baseline count; do not confuse value changes with number of observations.",
    "steps": [
      "Start 4,6,8 (mean 6).",
      "Predict adding 10.",
      "Compare adding 2 or 6 from the same baseline.",
      "Remove 8 or 4.",
      "Explain the direction."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Baseline",
        "type": "text"
      },
      {
        "key": "op",
        "label": "Action",
        "type": "select",
        "options": [
          "add",
          "remove"
        ]
      },
      {
        "key": "value",
        "label": "Value",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Add above",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,6,8",
          "op": "add",
          "value": "10"
        }
      },
      {
        "id": "p2",
        "label": "Add below",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,6,8",
          "op": "add",
          "value": "2"
        }
      },
      {
        "id": "p3",
        "label": "Add at mean",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,6,8",
          "op": "add",
          "value": "6"
        }
      },
      {
        "id": "p4",
        "label": "Remove high",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,6,8",
          "op": "remove",
          "value": "8"
        }
      },
      {
        "id": "p5",
        "label": "Remove low",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,6,8",
          "op": "remove",
          "value": "4"
        }
      }
    ],
    "answer": "12"
  },
  {
    "id": "CH05-S03",
    "num": 3,
    "title": "Keep the Mean Unchanged",
    "idea": "Can several values be added or changed without moving the mean?",
    "source": "106; 128–129 Q8",
    "module": "CH05-L02",
    "expected": "Inserted values with mean 9 preserve original mean 9; changing existing values by net zero preserves mean if count fixed.",
    "question": "Add two values below 9 and one above it in a different way, e.g. 6,8,13.",
    "guard": "Require sum of deviations zero for inserted/removed groups; median need not stay fixed.",
    "steps": [
      "Start 6,9,12.",
      "Add 7 and 11.",
      "Undo.",
      "Add 7,7,13.",
      "Compare unbalanced additions.",
      "Test changes −2,+1,+1."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Baseline",
        "type": "text"
      },
      {
        "key": "op",
        "label": "Operation",
        "type": "select",
        "options": [
          "insert",
          "change",
          "remove"
        ]
      },
      {
        "key": "changes",
        "label": "Added / removed / delta values",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Two inserted",
        "origin": "Lesson-plan values",
        "values": {
          "data": "6,9,12",
          "op": "insert",
          "changes": "7,11"
        }
      },
      {
        "id": "p2",
        "label": "Three inserted",
        "origin": "Lesson-plan values",
        "values": {
          "data": "6,9,12",
          "op": "insert",
          "changes": "7,7,13"
        }
      },
      {
        "id": "p3",
        "label": "Net change zero",
        "origin": "Lesson-plan values",
        "values": {
          "data": "6,9,12",
          "op": "change",
          "changes": "-2,1,1"
        }
      },
      {
        "id": "p4",
        "label": "Unbalanced",
        "origin": "Fictional practice",
        "values": {
          "data": "6,9,12",
          "op": "insert",
          "changes": "5,6"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S04",
    "num": 4,
    "title": "Shift and Scale Every Value",
    "idea": "How do a common addition and multiplication change the mean?",
    "source": "106–108; 113 Q1; 114 Q3; 127 Q5",
    "module": "CH05-L02",
    "expected": "Original mean 79/11≈7.18; +10 gives 189/11; doubled gives 158/11; sequence means 25.5,50,102; shoe correction 150.2−1=149.2 cm.",
    "question": "Predict the mean of the original data after multiplying by 3 and adding 2 (259/11).",
    "guard": "Transform all observations, not just the mean; no student body measurements required; negative scale reverses order, median still transforms affinely.",
    "steps": [
      "Use source 8,3,10,13,4,6,7,7,8,8,5.",
      "Add 10.",
      "Subtract 1 from original.",
      "Double original.",
      "Compare first 50 natural, odd and multiples-of-4 sequences."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Observations",
        "type": "text"
      },
      {
        "key": "a",
        "label": "Multiplier",
        "type": "number",
        "min": -5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Offset",
        "type": "number",
        "min": -20,
        "max": 20,
        "step": 0.1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Original",
        "origin": "Lesson-plan values",
        "values": {
          "data": "8,3,10,13,4,6,7,7,8,8,5",
          "a": 1,
          "b": 0
        }
      },
      {
        "id": "p2",
        "label": "Add 10",
        "origin": "Lesson-plan values",
        "values": {
          "data": "8,3,10,13,4,6,7,7,8,8,5",
          "a": 1,
          "b": 10
        }
      },
      {
        "id": "p3",
        "label": "Double",
        "origin": "Lesson-plan values",
        "values": {
          "data": "8,3,10,13,4,6,7,7,8,8,5",
          "a": 2,
          "b": 0
        }
      },
      {
        "id": "p4",
        "label": "First 50 natural",
        "origin": "Lesson-plan values",
        "values": {
          "data": "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50",
          "a": 1,
          "b": 0
        }
      },
      {
        "id": "p5",
        "label": "First 50 odd",
        "origin": "Lesson-plan values",
        "values": {
          "data": "1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,63,65,67,69,71,73,75,77,79,81,83,85,87,89,91,93,95,97,99",
          "a": 1,
          "b": 0
        }
      },
      {
        "id": "p6",
        "label": "First 50 multiples of 4",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,8,12,16,20,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80,84,88,92,96,100,104,108,112,116,120,124,128,132,136,140,144,148,152,156,160,164,168,172,176,180,184,188,192,196,200",
          "a": 1,
          "b": 0
        }
      },
      {
        "id": "p7",
        "label": "Uniform shoe correction",
        "origin": "Synthetic reconstruction matching selected source summaries; not original data",
        "values": {
          "data": "150.2",
          "a": 1,
          "b": -1
        }
      }
    ],
    "answer": "259/11"
  },
  {
    "id": "CH05-S05",
    "num": 5,
    "title": "Median Sorting and Middle-Value Lab",
    "idea": "Why does the middle value sometimes stay unchanged when data change?",
    "source": "108–109; 114 Q5; 115 Q6,9",
    "module": "CH05-L03",
    "expected": "Median 8 becomes 9.5 in example; adding a value strictly above median cannot decrease it but may leave it unchanged; repeated central values matter.",
    "question": "Find a value to add to 8,10,19,23,26,34,40,41,41,48,51,55,70,84,91,92 that preserves median 41 (41, for example).",
    "guard": "Retain duplicates; even median is average of middle pair; never say equal numbers strictly below/above when ties exist.",
    "steps": [
      "Start 4,7,8,12,14.",
      "Add 11.",
      "Identify middle pair 8,11.",
      "Try repeated 8 values.",
      "Remove below/above median.",
      "Test 16-value source list."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Observations",
        "type": "text"
      },
      {
        "key": "op",
        "label": "Action",
        "type": "select",
        "options": [
          "none",
          "add",
          "remove"
        ]
      },
      {
        "key": "value",
        "label": "Value",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Odd count",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,7,8,12,14",
          "op": "none",
          "value": "11"
        }
      },
      {
        "id": "p2",
        "label": "Even count",
        "origin": "Lesson-plan values",
        "values": {
          "data": "4,7,8,12,14",
          "op": "add",
          "value": "11"
        }
      },
      {
        "id": "p3",
        "label": "Tied median",
        "origin": "Lesson-plan values",
        "values": {
          "data": "8,10,19,23,26,34,40,41,41,48,51,55,70,84,91,92",
          "op": "add",
          "value": "41"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S06",
    "num": 6,
    "title": "Missing Value and Corrected Mean",
    "idea": "Can we recover a missing number from the mean?",
    "source": "109; 113 Q2; 115 Q7–8; 128 Q6",
    "module": "CH05-L04",
    "expected": "Missing 43 kg; corrected harvest mean 25.4; missing dot 16; y=13 in p.115 Q7; 15×134=2010.",
    "question": "Four known values 4,5,7,8 and target mean 6 for five values: recover 6.",
    "guard": "Count includes missing entries; rounded target mean may imply interval, not unique exact solution; examples treated as exact unless marked approximate.",
    "steps": [
      "Use wrestler example known sum 349, n=10, mean 39.2.",
      "Recover missing weight.",
      "Correct coconut sum 384 by −3.",
      "Solve missing dot from p.113.",
      "Find total from mean."
    ],
    "controls": [
      {
        "key": "op",
        "label": "Mode",
        "type": "select",
        "options": [
          "missing",
          "correct",
          "total"
        ]
      },
      {
        "key": "n",
        "label": "Total count",
        "type": "number",
        "min": 1,
        "max": 100,
        "step": 1
      },
      {
        "key": "mean",
        "label": "Target mean",
        "type": "text"
      },
      {
        "key": "known",
        "label": "Known sum",
        "type": "text"
      },
      {
        "key": "correction",
        "label": "Correction to sum",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Wrestlers",
        "origin": "Lesson-plan values",
        "values": {
          "op": "missing",
          "n": 10,
          "mean": "39.2",
          "known": "349",
          "correction": "0"
        }
      },
      {
        "id": "p2",
        "label": "Coconuts",
        "origin": "Lesson-plan values",
        "values": {
          "op": "correct",
          "n": 15,
          "mean": "0",
          "known": "384",
          "correction": "-3"
        }
      },
      {
        "id": "p3",
        "label": "Missing dot",
        "origin": "Lesson-plan values",
        "values": {
          "op": "missing",
          "n": 11,
          "mean": "9",
          "known": "83",
          "correction": "0"
        }
      },
      {
        "id": "p4",
        "label": "Total",
        "origin": "Lesson-plan values",
        "values": {
          "op": "total",
          "n": 15,
          "mean": "134",
          "known": "0",
          "correction": "0"
        }
      }
    ],
    "answer": "6"
  },
  {
    "id": "CH05-S07",
    "num": 7,
    "title": "Frequency Table and Dart Trials",
    "idea": "Why must repeated values be counted when calculating averages?",
    "source": "110; 115–116 Q10–11",
    "module": "CH05-L05",
    "expected": "Family total 36, weighted sum 188, mean 47/9≈5.22, median 5; darts n=62, sum=473, mean 473/62≈7.63, median 8, min 1, max 10.",
    "question": "Set 2,4,6 with frequencies 1,3,2: mean 13/3 and median 4. Enter mean; median.",
    "guard": "Frequency nonnegative integer; zero frequency excluded from min/max; no data if total zero; do not use a simple mean of distinct values.",
    "steps": [
      "Enter family-size frequencies.",
      "Compare simple mean of distinct values with weighted mean.",
      "Locate positions 18,19.",
      "Load darts table.",
      "Calculate mean and median."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Distinct values",
        "type": "text"
      },
      {
        "key": "freq",
        "label": "Frequencies",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Family model",
        "origin": "Synthetic reconstruction matching selected source summaries; not original data",
        "values": {
          "data": "3,4,5,6,7",
          "freq": "4,5,12,9,6"
        }
      },
      {
        "id": "p2",
        "label": "Dart model",
        "origin": "Synthetic reconstruction matching selected source summaries; not original data",
        "values": {
          "data": "1,6,8,9,10",
          "freq": "1,18,25,16,2"
        }
      },
      {
        "id": "p3",
        "label": "Cycling plot",
        "origin": "Lesson-plan values",
        "values": {
          "data": "0,1,2,3,4,5,6,7,8,9,10",
          "freq": "3,1,4,7,7,5,4,6,3,0,2"
        }
      },
      {
        "id": "p4",
        "label": "Challenge",
        "origin": "Lesson-plan values",
        "values": {
          "data": "2,4,6",
          "freq": "1,3,2"
        }
      }
    ],
    "answer": "13/3;4"
  },
  {
    "id": "CH05-S08",
    "num": 8,
    "title": "Spreadsheet Marks Workshop",
    "idea": "How can a spreadsheet compute many totals and averages at once?",
    "source": "111–113",
    "module": "CH05-L06",
    "expected": "E5=42; B7=27; Nagesh total 250; Gowri three-language average 30; formulas recalculate and ranges exclude headers.",
    "question": "Write Science average =AVERAGE(G2:G23); compare Odia and Telugu using source data.",
    "guard": "No macros or external links; use a restricted parser; distinguish zero from blank; anonymized aliases optional; no real student marks required.",
    "steps": [
      "Use 22 textbook rows.",
      "Locate E5 and B7.",
      "Enter =SUM(B3:G3).",
      "Average B7:D7.",
      "Compute subject means B2:B23 through G2:G23.",
      "Fill totals H2:H23.",
      "Change one fictional score."
    ],
    "controls": [],
    "presets": [
      {
        "id": "p1",
        "label": "22-row practice sheet",
        "origin": "Synthetic reconstruction matching selected source summaries; not original data",
        "values": {}
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S09",
    "num": 9,
    "title": "Mean Grid Puzzle",
    "idea": "Can rows, columns and diagonals all have the same average?",
    "source": "127 Q1",
    "module": "CH05-L07",
    "expected": "A simpler valid grid is 13,6,11 / 8,10,12 / 9,14,7 (all lines sum 30). Adding a constant to every cell shifts every line mean; rotations preserve all line sums.",
    "question": "Make a different solution with mean 10 using 2× deviations from the centre of the displayed valid grid.",
    "guard": "Nine values must be distinct; every row, column and both diagonals checked. Use the valid grid as preset; other solutions accepted.",
    "steps": [
      "Predict target sum 30.",
      "Place 13,6,11 / 8,10,12 / 9,14,7.",
      "Check every row, column and diagonal.",
      "Rotate or reflect.",
      "Try another valid set."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Nine grid entries (row order)",
        "type": "text"
      },
      {
        "key": "target",
        "label": "Target mean",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Valid grid",
        "origin": "Lesson-plan values",
        "values": {
          "data": "13,6,11,8,10,12,9,14,7",
          "target": "10"
        }
      },
      {
        "id": "p2",
        "label": "Alternate grid",
        "origin": "Fictional practice",
        "values": {
          "data": "16,2,12,6,10,14,8,18,4",
          "target": "10"
        }
      },
      {
        "id": "p3",
        "label": "Practice",
        "origin": "Fictional practice",
        "values": {
          "data": "1,2,3,4,5,6,7,8,9",
          "target": "10"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S10",
    "num": 10,
    "title": "Build Data to Meet a Target",
    "idea": "Can different collections have the same mean or median?",
    "source": "127 Q2,4",
    "module": "CH05-L07",
    "expected": "Examples 6,8,10; 10,15,16,20; 10,12,13,15,18; 1,2,3,4,5,6; 1,2,3,4,5,21. Q4 requires blanks sum 4: positive ordered pairs (1,3),(2,2),(3,1).",
    "question": "Create a second valid collection for each of the five targets.",
    "guard": "Do not require unique values unless stated; counting numbers start at 1; ordered and unordered solutions distinguished.",
    "steps": [
      "Construct 3 numbers mean 8.",
      "4 numbers median 15.5.",
      "5 numbers mean 13.6.",
      "6 numbers with mean=median or mean>median.",
      "Solve missing mean pair."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Your values",
        "type": "text"
      },
      {
        "key": "op",
        "label": "Target",
        "type": "select",
        "options": [
          "mean",
          "median",
          "equal",
          "greater",
          "pair"
        ]
      },
      {
        "key": "target",
        "label": "Target value",
        "type": "text"
      },
      {
        "key": "n",
        "label": "Required count",
        "type": "number",
        "min": 2,
        "max": 12,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Three mean 8",
        "origin": "Lesson-plan values",
        "values": {
          "data": "6,8,10",
          "op": "mean",
          "target": "8",
          "n": 3
        }
      },
      {
        "id": "p2",
        "label": "Four median 15.5",
        "origin": "Lesson-plan values",
        "values": {
          "data": "10,15,16,20",
          "op": "median",
          "target": "15.5",
          "n": 4
        }
      },
      {
        "id": "p3",
        "label": "Five mean 13.6",
        "origin": "Lesson-plan values",
        "values": {
          "data": "10,12,13,15,18",
          "op": "mean",
          "target": "13.6",
          "n": 5
        }
      },
      {
        "id": "p4",
        "label": "Mean = median",
        "origin": "Lesson-plan values",
        "values": {
          "data": "1,2,3,4,5,6",
          "op": "equal",
          "target": "0",
          "n": 6
        }
      },
      {
        "id": "p5",
        "label": "Mean > median",
        "origin": "Lesson-plan values",
        "values": {
          "data": "1,2,3,4,5,21",
          "op": "greater",
          "target": "0",
          "n": 6
        }
      },
      {
        "id": "p6",
        "label": "Missing pair sum 4",
        "origin": "Lesson-plan values",
        "values": {
          "data": "1,3",
          "op": "pair",
          "target": "4",
          "n": 2
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S11",
    "num": 11,
    "title": "Missing Median and Possibility Explorer",
    "idea": "How many ways can unknown observations satisfy a median?",
    "source": "114 Q5; 115 Q9; 127 Q3",
    "module": "CH05-L03",
    "expected": "p≥29 works in Q9, including 40,100,29,47,30; Q3 infinitely many positive-integer triples, e.g. (1,12,N) for N≥21 yields middle 12,14.",
    "question": "Produce two distinct examples with median 13 and explain why increasing N preserves it.",
    "guard": "A finite search does not prove exhaustiveness over unbounded counting numbers; order matters only if reporting ordered tuples.",
    "steps": [
      "Load p.115 data with p.",
      "Test seven candidates.",
      "Load 5,21,14 and three blanks.",
      "Construct one solution.",
      "Increase one large blank without changing median."
    ],
    "controls": [
      {
        "key": "data",
        "label": "Fixed values",
        "type": "text"
      },
      {
        "key": "unknown",
        "label": "Inserted unknown values",
        "type": "text"
      },
      {
        "key": "target",
        "label": "Target median",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Infinite family",
        "origin": "Lesson-plan values",
        "values": {
          "data": "5,21,14",
          "unknown": "1,12,21",
          "target": "13"
        }
      },
      {
        "id": "p2",
        "label": "Larger N",
        "origin": "Lesson-plan values",
        "values": {
          "data": "5,21,14",
          "unknown": "1,12,100",
          "target": "13"
        }
      },
      {
        "id": "p3",
        "label": "Tied median",
        "origin": "Lesson-plan values",
        "values": {
          "data": "8,10,19,23,26,34,40,41,41,48,51,55,70,84,91,92",
          "unknown": "41",
          "target": "41"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S12",
    "num": 12,
    "title": "Always, Sometimes or Never – Statistics Claims",
    "idea": "Which conclusions follow from data, and which need counterexamples?",
    "source": "115 Q6,10; 127 Q5; 128 Q8",
    "module": "CH05-L08",
    "expected": "Q6: never, always, sometimes (for individual four-value additions; universal wording flagged), never. Average of two even numbers or two multiples of 5 need not preserve divisibility; average of five multiples of 5 is an integer, not necessarily a multiple of 5. Net zero weight change preserves mean, not necessarily median.",
    "question": "Disprove “average of two even numbers is even” using 2,4; determine whether five multiples of 5 must average to a multiple of 5.",
    "guard": "A few successful trials do not prove universal claims; require algebra or order argument; distinguish data summaries from individual histories.",
    "steps": [
      "Test deleting a low median value.",
      "Insert below mean.",
      "Add four values with/without median change.",
      "Test averages of multiples.",
      "Inspect cycling totals vs daily records."
    ],
    "controls": [
      {
        "key": "claim",
        "label": "Claim",
        "type": "select",
        "options": [
          "even",
          "five",
          "below",
          "median",
          "cycling"
        ]
      },
      {
        "key": "data",
        "label": "Example data",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Two evens",
        "origin": "Lesson-plan values",
        "values": {
          "claim": "even",
          "data": "2,4"
        }
      },
      {
        "id": "p2",
        "label": "Five multiples of 5",
        "origin": "Fictional practice",
        "values": {
          "claim": "five",
          "data": "5,10,15,20,25"
        }
      },
      {
        "id": "p3",
        "label": "Median ties",
        "origin": "Fictional practice",
        "values": {
          "claim": "median",
          "data": "1,2,2,2,3"
        }
      },
      {
        "id": "p4",
        "label": "Weekly rides",
        "origin": "Fictional practice",
        "values": {
          "claim": "cycling",
          "data": "8,7,6"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S13",
    "num": 13,
    "title": "Temperature – Bar Graph to Line Graph",
    "idea": "How can the same monthly data be represented in two different graphs?",
    "source": "116–119",
    "module": "CH05-L09",
    "expected": "Punjab approx 19–38°C, Kerala approx 29–33°C in source plot; line graph exposes trends. These are monthly maxima, not daily averages.",
    "question": "Explain why a line graph with altered vertical scale can appear steeper without changing data.",
    "guard": "Source readings approximate; no current weather claim; use same data in both views and label scales; graph-specific definition of monthly maximum as source describes.",
    "steps": [
      "Identify year 2023, months and °C.",
      "Compare same point in both views.",
      "Read Punjab peak around June and Kerala peak around April.",
      "Compare annual ranges.",
      "Ask a question."
    ],
    "controls": [
      {
        "key": "style",
        "label": "Representation",
        "type": "select",
        "options": [
          "line",
          "bar"
        ]
      },
      {
        "key": "cursor",
        "label": "Month index",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "zoom",
        "label": "Vertical-axis floor",
        "type": "number",
        "min": 0,
        "max": 18,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Illustrative monthly curves",
        "origin": "Fictional practice",
        "values": {
          "style": "line",
          "cursor": 6,
          "zoom": 0
        }
      },
      {
        "id": "p2",
        "label": "Same values as bars",
        "origin": "Fictional practice",
        "values": {
          "style": "bar",
          "cursor": 4,
          "zoom": 0
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S14",
    "num": 14,
    "title": "Space Jam – Trend and Inference Detective",
    "idea": "What can launch counts tell us, and what cannot be inferred?",
    "source": "119–120",
    "module": "CH05-L09",
    "expected": "2023≈2900, 2024≈2800, so not increasing every year; unshown countries cannot be assumed zero; peak claim restricted to displayed years.",
    "question": "Explain why the graph cannot establish Nepal's count; estimate a year-to-year ratio with visible uncertainty.",
    "guard": "Objects launched ≠ launch events; world includes countries; avoid double counting and claims about years outside graph; exact graph points require transcription review.",
    "steps": [
      "Find approximate worldwide 2023 and 2024 counts.",
      "Compare changes.",
      "Test monotonic growth.",
      "Compare countries' sum with world.",
      "Identify doubling candidate years from graph."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Year index (2012 = 1)",
        "type": "number",
        "min": 1,
        "max": 13,
        "step": 1
      },
      {
        "key": "series",
        "label": "Display",
        "type": "select",
        "options": [
          "all",
          "World"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Approximate world endpoints",
        "origin": "Source reading (approximate; not digitized)",
        "values": {
          "cursor": 13,
          "series": "World"
        }
      },
      {
        "id": "p2",
        "label": "Practice four series",
        "origin": "Fictional practice",
        "values": {
          "cursor": 12,
          "series": "all"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S15",
    "num": 15,
    "title": "Rainfall Patterns – Six Cities",
    "idea": "How can monthly rainfall curves reveal seasonal patterns?",
    "source": "120–121",
    "module": "CH05-L10",
    "expected": "West coast examples peak June–August; Rameswaram October–December; Chennai peaks November; Puri July–September; patterns refer to source cities only.",
    "question": "Compare two cities with different peak seasons using plot evidence.",
    "guard": "Average rainfall amount (mm) differs from rainy-day counts; source years not specified; no causal conclusion from plots alone.",
    "steps": [
      "Identify months and rainfall units.",
      "Compare peaks.",
      "Contrast Rameswaram with Udupi/Mumbai/Kovalam.",
      "Distinguish low from zero.",
      "Ask about causes."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Month index",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "series",
        "label": "Group",
        "type": "select",
        "options": [
          "all",
          "West",
          "East"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Illustrative seasonal patterns",
        "origin": "Fictional practice",
        "values": {
          "cursor": 7,
          "series": "all"
        }
      },
      {
        "id": "p2",
        "label": "East coast comparison",
        "origin": "Fictional practice",
        "values": {
          "cursor": 11,
          "series": "East"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S16",
    "num": 16,
    "title": "Shop Visits and Purchases – Plot the Week",
    "idea": "How can two related series reveal changing customer activity?",
    "source": "122 Q1",
    "module": "CH05-L10",
    "expected": "Sunday has largest visitor and purchase averages; Tuesday gap 11, Sunday gap 9; purchaser series never exceeds visitor series in source.",
    "question": "For Tuesday compare 8/19 with Sunday 26/35; explain the difference between count and proportion.",
    "guard": "Values are averages, not exact individual counts or a measured conversion probability; preserve week order.",
    "steps": [
      "Enter visitors 16,19,10,14,20,22,35 and purchasers 10,8,7,11,12,16,26.",
      "Choose labels.",
      "Plot.",
      "Compare Sunday and Tuesday.",
      "Read gaps."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Day index (Mon = 1)",
        "type": "number",
        "min": 1,
        "max": 7,
        "step": 1
      },
      {
        "key": "visits",
        "label": "Visitors (Mon–Sun)",
        "type": "text"
      },
      {
        "key": "buys",
        "label": "Purchasers (Mon–Sun)",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Source week",
        "origin": "Lesson-plan values",
        "values": {
          "cursor": 7,
          "visits": "16,19,10,14,20,22,35",
          "buys": "10,8,7,11,12,16,26"
        }
      },
      {
        "id": "p2",
        "label": "Tuesday",
        "origin": "Lesson-plan values",
        "values": {
          "cursor": 2,
          "visits": "16,19,10,14,20,22,35",
          "buys": "10,8,7,11,12,16,26"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S17",
    "num": 17,
    "title": "Rainy Days – Complete a Missing Series",
    "idea": "Can a graph fill missing table entries and support annual comparisons?",
    "source": "122–123 first Q2",
    "module": "CH05-L11",
    "expected": "Exact supplied sums: Mangaluru 112.1, Port Blair 125.8, Rameswaram 42.3 days/year; Delhi values are approximate graph readings; compare after reading all months.",
    "question": "Explain why 27.7 average rainy days is meaningful even though an individual month has an integer count.",
    "guard": "Use nearest integer only when chosen; keep unrounded source entries; Delhi not invented; monthly counts bounded by days in month; verify graph-derived values before auto-grading.",
    "steps": [
      "Load three complete source rows.",
      "Read New Delhi values from graph.",
      "Plot the other cities.",
      "Sum monthly averages.",
      "Identify rainy seasons."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Month index",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "data",
        "label": "12 practice monthly rainy-day averages",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Source annual totals only",
        "origin": "Lesson-plan values",
        "values": {
          "cursor": 7,
          "data": ""
        }
      },
      {
        "id": "p2",
        "label": "Fictional monthly row",
        "origin": "Fictional practice",
        "values": {
          "cursor": 7,
          "data": "0,0,1,2,5,12,20,19,10,5,1,0"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S18",
    "num": 18,
    "title": "Monthly Births – Estimate an Annual Total",
    "idea": "How can monthly values be used to estimate a yearly total?",
    "source": "123 second Q2",
    "module": "CH05-L11",
    "expected": "Annual total is sum of 12 monthly counts, not mean or a single peak; graph-derived totals are approximate.",
    "question": "Compare two months and report an approximate difference with units.",
    "guard": "Use visible source range only; no interpolation as measured data; no demographic or current claim; source data not a raw table.",
    "steps": [
      "Read axes and graph span.",
      "Estimate July 2017.",
      "Compare January 2018,2019,2020.",
      "Select Jan–Dec 2019.",
      "Add monthly estimates."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Month index",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "data",
        "label": "Monthly estimates (millions)",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Synthetic 2019 practice",
        "origin": "Fictional practice",
        "values": {
          "cursor": 7,
          "data": "2.0,1.9,2.1,2.0,2.1,2.2,2.3,2.2,2.1,2.0,1.9,2.0"
        }
      },
      {
        "id": "p2",
        "label": "Enter 12 estimates",
        "origin": "Fictional practice",
        "values": {
          "cursor": 1,
          "data": ""
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S19",
    "num": 19,
    "title": "Rice vs Wheat – Infographic Decoder",
    "idea": "Does a preference score tell us an exact consumption percentage?",
    "source": "123–125",
    "module": "CH05-L12",
    "expected": "Score represents normalized consumption difference, not percent who eat rice/wheat; +100 does not imply no wheat; hidden score cannot be recovered exactly from shade.",
    "question": "Explain how two regions with the same score could have different consumption amounts.",
    "guard": "Map marked not to scale; no geographical measurement; use reviewed source labels and approximation bands; do not infer individual preferences.",
    "steps": [
      "Read −100 to +100 scale.",
      "Identify rice-positive and wheat-negative.",
      "Rank visible values.",
      "Estimate hidden Karnataka.",
      "Discuss near-zero scores."
    ],
    "controls": [
      {
        "key": "score",
        "label": "Illustrative signed score",
        "type": "number",
        "min": -100,
        "max": 100,
        "step": 1
      },
      {
        "key": "hidden",
        "label": "Score display",
        "type": "select",
        "options": [
          "visible",
          "hidden"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Rice positive",
        "origin": "Fictional practice",
        "values": {
          "score": 70,
          "hidden": "visible"
        }
      },
      {
        "id": "p2",
        "label": "Wheat negative",
        "origin": "Fictional practice",
        "values": {
          "score": -70,
          "hidden": "visible"
        }
      },
      {
        "id": "p3",
        "label": "Unknown score",
        "origin": "Fictional practice",
        "values": {
          "score": 30,
          "hidden": "hidden"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S20",
    "num": 20,
    "title": "What Can a Strip Say? – Daily Activity Timeline",
    "idea": "How can 48 half-hour cells describe an entire day?",
    "source": "125–126; 131 Q12",
    "module": "CH05-L12",
    "expected": "48×30 min=24 h; six listed categories; school day and movie interpretations are hypotheses if activities not uniquely labeled.",
    "question": "Build a fictional day with 8 h sleep, 7 h school, 1.5 h meals, 1 h travel, 1.5 h self-care, 5 h leisure.",
    "guard": "Exactly one category per cell in basic model; no real schedules required; preserve source five/six wording discrepancy; classify uncertain interpretations as such.",
    "steps": [
      "Interpret the three source strips.",
      "Hypothesize Friday/Saturday/Sunday.",
      "Mark likely lunch and movie intervals.",
      "Create fictional weekday.",
      "Count categories."
    ],
    "controls": [
      {
        "key": "category",
        "label": "Activity index (0–5)",
        "type": "number",
        "min": 0,
        "max": 5,
        "step": 1
      },
      {
        "key": "start",
        "label": "First half-hour cell (0–47)",
        "type": "number",
        "min": 0,
        "max": 47,
        "step": 1
      },
      {
        "key": "end",
        "label": "End cell (exclusive)",
        "type": "number",
        "min": 1,
        "max": 48,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Fictional complete weekday",
        "origin": "Fictional practice",
        "values": {
          "category": 0,
          "start": 0,
          "end": 16
        }
      },
      {
        "id": "p2",
        "label": "Challenge totals",
        "origin": "Lesson-plan values",
        "values": {
          "category": 1,
          "start": 16,
          "end": 30
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S21",
    "num": 21,
    "title": "Sleepy-Deepy – Graph Scale and Age Trends",
    "idea": "Can zooming a graph change how a trend looks?",
    "source": "126–127",
    "module": "CH05-L13",
    "expected": "Source approx 9.5 h at age 6, 8 h ages 30–50, rising toward 8.5 h later; zoom does not change data.",
    "question": "Explain why population averages cannot determine how much an individual sleeps.",
    "guard": "Historical illustrative source data, not medical advice; no personal health data; text 80 points vs 70 columns discrepancy not used for assessment.",
    "steps": [
      "Read ages 6–75.",
      "Compare full and zoomed axes.",
      "Estimate age 6 and middle adulthood.",
      "Examine later-age increase.",
      "Discuss averages."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Age index (6 = 1)",
        "type": "number",
        "min": 1,
        "max": 70,
        "step": 1
      },
      {
        "key": "zoom",
        "label": "Vertical-axis floor (h)",
        "type": "number",
        "min": 0,
        "max": 7.5,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Approximate trend anchors",
        "origin": "Source reading (approximate; not digitized)",
        "values": {
          "cursor": 1,
          "zoom": 0
        }
      },
      {
        "id": "p2",
        "label": "Zoom same points",
        "origin": "Source reading (approximate; not digitized)",
        "values": {
          "cursor": 45,
          "zoom": 7.5
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S22",
    "num": 22,
    "title": "Salt Prices – Multi-State Time Series",
    "idea": "How do we compare changes in prices over ten years?",
    "source": "129 Q9",
    "module": "CH05-L14",
    "expected": "West Bengal rises 23.99−9.47=14.52 rupees, greatest absolute rise; Gujarat +2.70, UP +8.66; rounded values can change visual details.",
    "question": "Compute percent changes for Gujarat and UP as optional link to Chapter 1.",
    "guard": "Use source price figures, no current market data; source does not specify package quantity in table heading, so do not invent ₹/kg; distinguish price change from year-to-year variation.",
    "steps": [
      "Plot three selected states.",
      "Compare Gujarat and Uttar Pradesh.",
      "Calculate endpoint changes across all six.",
      "Distinguish absolute/relative change."
    ],
    "controls": [
      {
        "key": "style",
        "label": "Display",
        "type": "select",
        "options": [
          "exact",
          "rounded"
        ]
      },
      {
        "key": "cursor",
        "label": "Year index (2016 = 1)",
        "type": "number",
        "min": 1,
        "max": 10,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "West Bengal endpoints and known changes",
        "origin": "Lesson-plan values",
        "values": {
          "style": "exact",
          "cursor": 10
        }
      },
      {
        "id": "p2",
        "label": "Rounded display",
        "origin": "Lesson-plan values",
        "values": {
          "style": "rounded",
          "cursor": 10
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S23",
    "num": 23,
    "title": "Lighting Sources – Evidence vs Assumption",
    "idea": "What can a primary-lighting-source graph establish?",
    "source": "130 Q10",
    "module": "CH05-L14",
    "expected": "Source supports rural kerosene/urban electricity majority in 1983 and declining kerosene; urban electricity about 10% in 2000 not supported; no evidence about power cuts.",
    "question": "Explain why a household can use electricity as primary source but still experience outages.",
    "guard": "Share of households not reliability or service hours; approximate plot readings, no causal claims.",
    "steps": [
      "Inspect 1983.",
      "Compare trends over years.",
      "Test urban electricity claim for 2000.",
      "Discuss power cuts claim."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Practice year index",
        "type": "number",
        "min": 1,
        "max": 5,
        "step": 1
      },
      {
        "key": "claim",
        "label": "Claim",
        "type": "select",
        "options": [
          "primary",
          "outage"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Illustrative lighting trends",
        "origin": "Fictional practice",
        "values": {
          "cursor": 1,
          "claim": "primary"
        }
      },
      {
        "id": "p2",
        "label": "Outage inference",
        "origin": "Fictional practice",
        "values": {
          "cursor": 5,
          "claim": "outage"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S24",
    "num": 24,
    "title": "Hobbies and Games – Rural and Urban Averages",
    "idea": "What does an average curve tell us about a group versus one child?",
    "source": "130–131 Q11",
    "module": "CH05-L13",
    "expected": "Averages do not imply every child spends at least the mean; older-age curve is lower in source; numerical answers read from source graph with tolerance.",
    "question": "Create two fictional datasets with the same average but different minimums.",
    "guard": "No health advice or collection of personal activity data; exact graph points not supplied, approximate readings require educator confirmation.",
    "steps": [
      "Read urban age 10.",
      "Find rural age near 1.5 h using choices.",
      "Compare ages 10 and 15.",
      "Test all-individual claim."
    ],
    "controls": [
      {
        "key": "cursor",
        "label": "Age index (6 = 1)",
        "type": "number",
        "min": 1,
        "max": 13,
        "step": 1
      },
      {
        "key": "series",
        "label": "Group",
        "type": "select",
        "options": [
          "all",
          "Rural",
          "Urban"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Fictional age averages",
        "origin": "Fictional practice",
        "values": {
          "cursor": 5,
          "series": "all"
        }
      },
      {
        "id": "p2",
        "label": "Compare rural",
        "origin": "Fictional practice",
        "values": {
          "cursor": 10,
          "series": "Rural"
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S25",
    "num": 25,
    "title": "Data Project Studio – Activity, Sleep and School Hours",
    "idea": "How can we collect and summarize data responsibly?",
    "source": "131 Q12–13",
    "module": "CH05-L15",
    "expected": "Activity average durations sum to 24 h if each complete day does; group averages/medians use actual observations and stated counts; school 9:30–16:30 is 7 h incl breaks.",
    "question": "Use synthetic records for 3 schools and compare instructional hours, not total hours alone.",
    "guard": "Use synthetic/consented anonymous records; avoid names, addresses, exact personal schedules; aggregate categories before publishing; average strip need not imply typical chronological order.",
    "steps": [
      "Create a week of fictional day strips.",
      "Compute per-activity average.",
      "Group sample sleep by age band or school hours by class/break time.",
      "Compare.",
      "Present one observation and limitation."
    ],
    "controls": [
      {
        "key": "op",
        "label": "Project",
        "type": "select",
        "options": [
          "activity",
          "sleep",
          "school"
        ]
      },
      {
        "key": "data",
        "label": "Fictional values / total hours",
        "type": "text"
      },
      {
        "key": "breaks",
        "label": "Break hours (school)",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Three schools",
        "origin": "Fictional practice",
        "values": {
          "op": "school",
          "data": "7,7.5,6.5",
          "breaks": "1,.5,.75"
        }
      },
      {
        "id": "p2",
        "label": "Fictional sleep group",
        "origin": "Fictional practice",
        "values": {
          "op": "sleep",
          "data": "8,8.5,9,7.5",
          "breaks": ""
        }
      },
      {
        "id": "p3",
        "label": "Complete activity days",
        "origin": "Fictional practice",
        "values": {
          "op": "activity",
          "data": "",
          "breaks": ""
        }
      }
    ],
    "answer": null
  },
  {
    "id": "CH05-S26",
    "num": 26,
    "title": "Sunrise, Sunset and Day Length",
    "idea": "How can two time curves reveal the length of daylight?",
    "source": "131–132 Q14",
    "module": "CH05-L16",
    "expected": "Day length = sunset−sunrise in common local time; earliest January sunrise read from source plot; clarify longest single day versus total annual daylight.",
    "question": "For a fictional 06:15 sunrise and 18:45 sunset, calculate 12 h 30 min. Enter minutes.",
    "guard": "Source chart readings approximate; no current astronomy forecasts; do not equate longest summer day with greatest annual daylight; clarify ambiguous wording before grading.",
    "steps": [
      "Identify lower morning and upper evening curves.",
      "Read January values.",
      "Calculate day length for each.",
      "Compare maximum and annual patterns."
    ],
    "controls": [
      {
        "key": "rise",
        "label": "Sunrise HH:MM",
        "type": "text"
      },
      {
        "key": "set",
        "label": "Sunset HH:MM",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Daylight challenge",
        "origin": "Lesson-plan values",
        "values": {
          "rise": "06:15",
          "set": "18:45",
          "cursor": 6
        }
      },
      {
        "id": "p2",
        "label": "Fictional winter day",
        "origin": "Fictional practice",
        "values": {
          "rise": "07:00",
          "set": "17:30",
          "cursor": 1
        }
      }
    ],
    "answer": "750"
  },
  {
    "id": "CH05-S27",
    "num": 27,
    "title": "Moonrise and Moonset – Time Wrap Explorer",
    "idea": "Why do moonrise and moonset curves wrap at midnight?",
    "source": "132 Q15",
    "module": "CH05-L16",
    "expected": "New moon approximately near solar conjunction, full moon near opposition; plot suggests dates only under approximate solar-time assumptions; source month/year not identified.",
    "question": "Show how 23:30 followed by 00:20 next day represents a 50-minute forward shift, not a 23 h 10 min decrease. Enter forward shift in minutes.",
    "guard": "Do not treat a wrap as abrupt physical reversal; exact phase requires date, location and solar/ephemeris information; no external astronomy lookup needed for this source exercise.",
    "steps": [
      "Read two labelled series.",
      "Locate midnight wrap.",
      "Inspect times near sunrise/sunset.",
      "Estimate dates of new/full moon from relative times.",
      "Explain uncertainty."
    ],
    "controls": [
      {
        "key": "rise",
        "label": "First time HH:MM",
        "type": "text"
      },
      {
        "key": "set",
        "label": "Next time HH:MM",
        "type": "text"
      },
      {
        "key": "wrap",
        "label": "Plot mode",
        "type": "select",
        "options": [
          "wrapped",
          "unwrapped"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Midnight challenge",
        "origin": "Lesson-plan values",
        "values": {
          "rise": "23:30",
          "set": "00:20",
          "wrap": "wrapped"
        }
      },
      {
        "id": "p2",
        "label": "Unwrap",
        "origin": "Lesson-plan values",
        "values": {
          "rise": "23:30",
          "set": "00:20",
          "wrap": "unwrapped"
        }
      }
    ],
    "answer": "50"
  },
  {
    "id": "CH05-S28",
    "num": 28,
    "title": "Game of Hex – Connect Opposite Sides",
    "idea": "How can a connected path win a strategy game?",
    "source": "134 closing puzzle",
    "module": "CH05-L17",
    "expected": "Win requires uninterrupted same-colour edge-adjacent path between correct sides; no moves after game ends.",
    "question": "Explain a blocking move or complete a reviewed 5×5 position.",
    "guard": "Pieces immutable in live play; six neighbors in axial grid; no diagonal corner-only links; separate teaching reset from legal gameplay.",
    "steps": [
      "Inspect 11×11 example.",
      "Play smaller practice grid.",
      "Alternate colours.",
      "Connect assigned opposite sides.",
      "Highlight winning chain."
    ],
    "controls": [
      {
        "key": "size",
        "label": "Board size",
        "type": "number",
        "min": 3,
        "max": 11,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "5 × 5 practice",
        "origin": "Fictional practice",
        "values": {
          "size": 5
        }
      },
      {
        "id": "p2",
        "label": "11 × 11 example size",
        "origin": "Lesson-plan values",
        "values": {
          "size": 11
        }
      },
      {
        "id": "p3",
        "label": "3 × 3 practice",
        "origin": "Fictional practice",
        "values": {
          "size": 3
        }
      }
    ],
    "answer": null
  }
];
export function getInitialState(a,id){const p=a.presets.find(p=>p.id===id)||a.presets[0];return {preset:p.id,values:{...p.values}};}
