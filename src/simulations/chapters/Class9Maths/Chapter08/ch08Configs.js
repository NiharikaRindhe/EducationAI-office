import {solve,parse,param,num} from "./seqMath.js";
export const SEQ_SIMS = [
  {
    "id": "C08-S02",
    "title": "Triangular Dot Pattern Builder",
    "ref": "8.1 Fig.8.1, p.175; 8.5 p.185",
    "phase": 1,
    "kind": "dots",
    "controls": [
      {
        "key": "n",
        "label": "Rows",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 1
      }
    ],
    "reason": "Row n adds n dots; sum the row lengths.",
    "wrong": "Each row always adds the same number.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 5
        }
      },
      {
        "id": "e1",
        "label": "First row",
        "mode": "explore",
        "values": {
          "n": 1
        }
      },
      {
        "id": "e2",
        "label": "Large stage",
        "mode": "explore",
        "values": {
          "n": 30
        }
      },
      {
        "id": "guided1",
        "label": "Guided: row 6",
        "mode": "guided",
        "values": {
          "n": 6
        },
        "question": "Predict the total dots in 6 rows.",
        "answers": [
          "21"
        ]
      },
      {
        "id": "challenge1",
        "label": "T7",
        "mode": "challenge",
        "values": {
          "n": 7
        },
        "question": "Find T(7).",
        "answers": [
          "28"
        ]
      },
      {
        "id": "challenge2",
        "label": "T8",
        "mode": "challenge",
        "values": {
          "n": 8
        },
        "question": "Find T(8).",
        "answers": [
          "36"
        ]
      },
      {
        "id": "challenge3",
        "label": "T17",
        "mode": "challenge",
        "values": {
          "n": 17
        },
        "question": "Find T(17).",
        "answers": [
          "153"
        ]
      },
      {
        "id": "challenge4",
        "label": "T80",
        "mode": "challenge",
        "values": {
          "n": 80
        },
        "question": "Find T(80).",
        "answers": [
          "3240"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S03",
    "title": "Odd Number Square Mosaic",
    "ref": "8.1 Fig.8.2, p.175",
    "phase": 1,
    "kind": "odd",
    "controls": [
      {
        "key": "n",
        "label": "Square side",
        "type": "range",
        "min": 1,
        "max": 25,
        "step": 1
      },
      {
        "key": "isolate",
        "label": "Isolate newest layer",
        "type": "toggle"
      }
    ],
    "reason": "The two edges share a corner, so the new layer has 2n−1 cells.",
    "wrong": "The shared corner is counted twice.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 4,
          "isolate": false
        }
      },
      {
        "id": "e1",
        "label": "Side 9",
        "mode": "explore",
        "values": {
          "n": 9,
          "isolate": false
        }
      },
      {
        "id": "guided1",
        "label": "Guided: side 4",
        "mode": "guided",
        "values": {
          "n": 4,
          "isolate": false
        },
        "question": "How many new cells and total cells?",
        "answers": [
          "7",
          "16"
        ]
      },
      {
        "id": "challenge1",
        "label": "Side 10",
        "mode": "challenge",
        "values": {
          "n": 10,
          "isolate": false
        },
        "question": "New layer and sum of first 10 odd numbers?",
        "answers": [
          "19",
          "100"
        ]
      },
      {
        "id": "challenge2",
        "label": "Side 1",
        "mode": "challenge",
        "values": {
          "n": 1,
          "isolate": false
        },
        "question": "How many cells in the first layer?",
        "answers": [
          "1"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S09",
    "title": "Virahānka–Fibonacci Staircase",
    "ref": "8.3, p.179",
    "phase": 1,
    "kind": "vir",
    "controls": [
      {
        "key": "n",
        "label": "Beat length",
        "type": "range",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "last",
        "label": "Last beat",
        "type": "select",
        "options": [
          "all",
          "short",
          "long"
        ]
      },
      {
        "key": "page",
        "label": "Arrangement page",
        "type": "range",
        "min": 0,
        "max": 19,
        "step": 1
      }
    ],
    "reason": "Every arrangement ends in a short or long beat, leaving length n−1 or n−2.",
    "wrong": "Every arrangement has exactly two predecessors.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 4,
          "last": "all",
          "page": 0
        }
      },
      {
        "id": "e1",
        "label": "Length 2",
        "mode": "explore",
        "values": {
          "n": 2,
          "last": "all",
          "page": 0
        }
      },
      {
        "id": "e2",
        "label": "Length 12",
        "mode": "explore",
        "values": {
          "n": 12,
          "last": "all",
          "page": 0
        }
      },
      {
        "id": "guided1",
        "label": "Guided: length 4",
        "mode": "guided",
        "values": {
          "n": 4,
          "last": "all",
          "page": 0
        },
        "question": "How many short/long beat arrangements fit length 4?",
        "answers": [
          "5"
        ]
      },
      {
        "id": "challenge1",
        "label": "V7",
        "mode": "challenge",
        "values": {
          "n": 7,
          "last": "all",
          "page": 0
        },
        "question": "Find V7 with V1=1 and V2=2.",
        "answers": [
          "21"
        ]
      },
      {
        "id": "challenge2",
        "label": "V10",
        "mode": "challenge",
        "values": {
          "n": 10,
          "last": "all",
          "page": 0
        },
        "question": "Find V10.",
        "answers": [
          "89"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S11",
    "title": "Arithmetic Square Growth Factory",
    "ref": "8.4 Fig.8.3, pp.180–181",
    "phase": 1,
    "kind": "cross",
    "controls": [
      {
        "key": "n",
        "label": "Stage",
        "type": "range",
        "min": 1,
        "max": 50,
        "step": 1
      },
      {
        "key": "d",
        "label": "Squares added each stage",
        "type": "range",
        "min": 0,
        "max": 12,
        "step": 1
      }
    ],
    "reason": "Add the common difference once for each step after stage 1.",
    "wrong": "Multiply the previous count by the common difference.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 4,
          "d": 4
        }
      },
      {
        "id": "e1",
        "label": "Abstract +3",
        "mode": "explore",
        "values": {
          "n": 4,
          "d": 3
        }
      },
      {
        "id": "e2",
        "label": "Constant",
        "mode": "explore",
        "values": {
          "n": 4,
          "d": 0
        }
      },
      {
        "id": "guided1",
        "label": "Guided: stage 20",
        "mode": "guided",
        "values": {
          "n": 20,
          "d": 4
        },
        "question": "Find stage 20 if stage 1 has 1 square and each stage adds 4.",
        "answers": [
          "77"
        ]
      },
      {
        "id": "challenge1",
        "label": "Stages 10–12",
        "mode": "challenge",
        "values": {
          "n": 12,
          "d": 4
        },
        "question": "Find counts at stages 10, 11 and 12.",
        "answers": [
          "37",
          "41",
          "45"
        ]
      },
      {
        "id": "challenge2",
        "label": "Difference",
        "mode": "challenge",
        "values": {
          "n": 4,
          "d": 4
        },
        "question": "Find the common difference of 1,5,9,13.",
        "answers": [
          "4"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S12",
    "title": "AP Parameter and Difference Laboratory",
    "ref": "8.4, pp.180–183; Exercise 8.2 Q1–3",
    "phase": 1,
    "kind": "ap",
    "controls": [
      {
        "key": "a",
        "label": "First term a",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "d",
        "label": "Difference d",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "n",
        "label": "Number of terms",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 1
      },
      {
        "key": "target",
        "label": "Test membership",
        "type": "rational",
        "min": -10000,
        "max": 10000,
        "nonzero": false
      }
    ],
    "reason": "Each step adds d; a member index must be a positive integer.",
    "wrong": "A fractional index is a valid term position.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "11",
          "d": "-4",
          "n": 5,
          "target": "3"
        }
      },
      {
        "id": "e1",
        "label": "Constant",
        "mode": "explore",
        "values": {
          "a": "11",
          "d": "0",
          "n": 5,
          "target": "3"
        }
      },
      {
        "id": "e2",
        "label": "Fractional",
        "mode": "explore",
        "values": {
          "a": "1/2",
          "d": "3/4",
          "n": 5,
          "target": "3"
        }
      },
      {
        "id": "e3",
        "label": "473 membership",
        "mode": "explore",
        "values": {
          "a": "3",
          "d": "5",
          "n": 5,
          "target": "473"
        }
      },
      {
        "id": "guided1",
        "label": "Guided: decreasing",
        "mode": "guided",
        "values": {
          "a": "11",
          "d": "-4",
          "n": 5,
          "target": "3"
        },
        "question": "Find term 5 for a=11, d=−4.",
        "answers": [
          "-5"
        ]
      },
      {
        "id": "challenge1",
        "label": "Term 10 / 26",
        "mode": "challenge",
        "values": {
          "a": "3",
          "d": "5",
          "n": 26,
          "target": "473"
        },
        "question": "For 3,8,13,18,… find t10 and t26.",
        "answers": [
          "48",
          "128"
        ]
      },
      {
        "id": "challenge2",
        "label": "Linear rule",
        "mode": "challenge",
        "values": {
          "a": "11",
          "d": "-3",
          "n": 4,
          "target": "3"
        },
        "question": "Write t(n)=c+mn. Enter c, m for 11,8,5,2.",
        "answers": [
          "14",
          "-3"
        ]
      },
      {
        "id": "challenge3",
        "label": "473 membership",
        "mode": "challenge",
        "values": {
          "a": "3",
          "d": "5",
          "n": 5,
          "target": "473"
        },
        "question": "For 3,8,13,… at which positive integer index is 473?",
        "answers": [
          "95"
        ]
      },
      {
        "id": "challenge4",
        "label": "471 membership",
        "mode": "challenge",
        "values": {
          "a": "3",
          "d": "5",
          "n": 5,
          "target": "471"
        },
        "question": "For the same AP, enter the candidate index for 471 (not a member).",
        "answers": [
          "473/5"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S13",
    "title": "AP Graph and Linear Relationship",
    "ref": "8.4.1, pp.181–183",
    "phase": 1,
    "kind": "apgraph",
    "controls": [
      {
        "key": "a",
        "label": "First term a",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "d",
        "label": "Difference d",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "n",
        "label": "Number of terms",
        "type": "range",
        "min": 2,
        "max": 30,
        "step": 1
      },
      {
        "key": "i",
        "label": "First selected index",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 1
      },
      {
        "key": "j",
        "label": "Second selected index",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 1
      },
      {
        "key": "guide",
        "label": "Dashed continuous guide",
        "type": "toggle"
      }
    ],
    "reason": "Rise divided by run equals d; the guide intercept at n=0 is a−d.",
    "wrong": "The intercept at n=0 is always the first term.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "1",
          "d": "4",
          "n": 6,
          "i": 1,
          "j": 4,
          "guide": true
        }
      },
      {
        "id": "e1",
        "label": "Horizontal",
        "mode": "explore",
        "values": {
          "a": "1",
          "d": "0",
          "n": 6,
          "i": 1,
          "j": 4,
          "guide": true
        }
      },
      {
        "id": "e2",
        "label": "Negative slope",
        "mode": "explore",
        "values": {
          "a": "1",
          "d": "-2",
          "n": 6,
          "i": 1,
          "j": 4,
          "guide": true
        }
      },
      {
        "id": "guided1",
        "label": "Guided: slope",
        "mode": "guided",
        "values": {
          "a": "1",
          "d": "4",
          "n": 6,
          "i": 1,
          "j": 4,
          "guide": true
        },
        "question": "For 1,5,9,13,… enter slope and guide intercept.",
        "answers": [
          "4",
          "-3"
        ]
      },
      {
        "id": "challenge1",
        "label": "Shifted guide",
        "mode": "challenge",
        "values": {
          "a": "-5",
          "d": "4",
          "n": 6,
          "i": 1,
          "j": 4,
          "guide": true
        },
        "question": "For −5,−1,3,7,… enter slope, guide intercept and t6.",
        "answers": [
          "4",
          "-9",
          "15"
        ]
      },
      {
        "id": "challenge2",
        "label": "Fractional slope",
        "mode": "challenge",
        "values": {
          "a": "2",
          "d": "-1/2",
          "n": 6,
          "i": 1,
          "j": 4,
          "guide": true
        },
        "question": "Enter slope and guide intercept.",
        "answers": [
          "-1/2",
          "5/2"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S16",
    "title": "Natural Number Pairing Puzzle",
    "ref": "8.5, pp.183–184",
    "phase": 1,
    "kind": "pair",
    "controls": [
      {
        "key": "n",
        "label": "Number of cards",
        "type": "range",
        "min": 1,
        "max": 50,
        "step": 1
      },
      {
        "key": "step",
        "label": "Construction step",
        "type": "range",
        "min": 0,
        "max": 2,
        "step": 1
      }
    ],
    "reason": "Two full rows in reverse order create n pairs of n+1; divide by two.",
    "wrong": "Remove the middle term when n is odd.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 10,
          "step": 2
        }
      },
      {
        "id": "e1",
        "label": "Odd n",
        "mode": "explore",
        "values": {
          "n": 9,
          "step": 2
        }
      },
      {
        "id": "e2",
        "label": "Reverse rows",
        "mode": "explore",
        "values": {
          "n": 10,
          "step": 0
        }
      },
      {
        "id": "guided1",
        "label": "Guided: 10",
        "mode": "guided",
        "values": {
          "n": 10,
          "step": 2
        },
        "question": "For n=10 enter doubled sum and one sum.",
        "answers": [
          "110",
          "55"
        ]
      },
      {
        "id": "challenge1",
        "label": "S20",
        "mode": "challenge",
        "values": {
          "n": 20,
          "step": 2
        },
        "question": "Find 1+2+…+20.",
        "answers": [
          "210"
        ]
      },
      {
        "id": "challenge2",
        "label": "S50",
        "mode": "challenge",
        "values": {
          "n": 50,
          "step": 2
        },
        "question": "Find 1+2+…+50.",
        "answers": [
          "1275"
        ]
      },
      {
        "id": "challenge3",
        "label": "S1000",
        "mode": "challenge",
        "values": {
          "n": 1000,
          "step": 2
        },
        "question": "Find 1+2+…+1000.",
        "answers": [
          "500500"
        ]
      }
    ],
    "animation": "step"
  },
  {
    "id": "C08-S17",
    "title": "Double Triangle Rectangle Dissection",
    "ref": "8.5 Fig.8.5, p.184; Exercise 8.2 Q7",
    "phase": 2,
    "kind": "double",
    "controls": [
      {
        "key": "n",
        "label": "Rows",
        "type": "range",
        "min": 1,
        "max": 25,
        "step": 1
      },
      {
        "key": "step",
        "label": "Dissection step",
        "type": "range",
        "min": 0,
        "max": 2,
        "step": 1
      }
    ],
    "reason": "Two congruent arrays form an n by (n+1) rectangle, so one is half.",
    "wrong": "The two arrays have different numbers of dots.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 6,
          "step": 2
        }
      },
      {
        "id": "e1",
        "label": "Separated",
        "mode": "explore",
        "values": {
          "n": 6,
          "step": 1
        }
      },
      {
        "id": "e2",
        "label": "One copy",
        "mode": "explore",
        "values": {
          "n": 6,
          "step": 0
        }
      },
      {
        "id": "guided1",
        "label": "Guided: six rows",
        "mode": "guided",
        "values": {
          "n": 6,
          "step": 2
        },
        "question": "Enter rectangle count and count per triangle.",
        "answers": [
          "42",
          "21"
        ]
      },
      {
        "id": "challenge1",
        "label": "25 rows",
        "mode": "challenge",
        "values": {
          "n": 25,
          "step": 2
        },
        "question": "How many marbles in 25 rows?",
        "answers": [
          "325"
        ]
      },
      {
        "id": "challenge2",
        "label": "Four rows",
        "mode": "challenge",
        "values": {
          "n": 4,
          "step": 2
        },
        "question": "How many dots in the combined rectangle?",
        "answers": [
          "20"
        ]
      }
    ],
    "animation": "step"
  },
  {
    "id": "C08-S20",
    "title": "Geometric Square Doubling Factory",
    "ref": "8.6 Fig.8.6, pp.186–187",
    "phase": 1,
    "kind": "doubling",
    "controls": [
      {
        "key": "n",
        "label": "Stage",
        "type": "range",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "compare",
        "label": "Compare AP adding 3",
        "type": "toggle"
      }
    ],
    "reason": "Each stage duplicates every existing square, keeping ratio 2.",
    "wrong": "The common difference is always 3.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 4,
          "compare": false
        }
      },
      {
        "id": "e1",
        "label": "Compare AP",
        "mode": "explore",
        "values": {
          "n": 4,
          "compare": true
        }
      },
      {
        "id": "e2",
        "label": "Stage 1",
        "mode": "explore",
        "values": {
          "n": 1,
          "compare": false
        }
      },
      {
        "id": "guided1",
        "label": "Guided: next two",
        "mode": "guided",
        "values": {
          "n": 6,
          "compare": false
        },
        "question": "After 3,6,12,24, enter the next two terms.",
        "answers": [
          "48",
          "96"
        ]
      },
      {
        "id": "challenge1",
        "label": "Stage 10",
        "mode": "challenge",
        "values": {
          "n": 10,
          "compare": false
        },
        "question": "Find stage 10.",
        "answers": [
          "1536"
        ]
      },
      {
        "id": "challenge2",
        "label": "Stage 12",
        "mode": "challenge",
        "values": {
          "n": 12,
          "compare": false
        },
        "question": "Find stage 12.",
        "answers": [
          "6144"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S21",
    "title": "GP Ratio and Sign Explorer",
    "ref": "8.6, pp.187–188",
    "phase": 1,
    "kind": "gp",
    "controls": [
      {
        "key": "a",
        "label": "First term a",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": true
      },
      {
        "key": "r",
        "label": "Ratio r",
        "type": "rational",
        "min": -4,
        "max": 4,
        "nonzero": true
      },
      {
        "key": "n",
        "label": "Number of terms",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 1
      }
    ],
    "reason": "Multiply by the same nonzero ratio; a negative ratio alternates signs.",
    "wrong": "The difference of consecutive terms is always the ratio.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "5",
          "r": "3/4",
          "n": 4
        }
      },
      {
        "id": "e1",
        "label": "Alternating",
        "mode": "explore",
        "values": {
          "a": "1",
          "r": "-1",
          "n": 4
        }
      },
      {
        "id": "e2",
        "label": "Half",
        "mode": "explore",
        "values": {
          "a": "5",
          "r": "1/2",
          "n": 4
        }
      },
      {
        "id": "e3",
        "label": "Constant",
        "mode": "explore",
        "values": {
          "a": "5",
          "r": "1",
          "n": 4
        }
      },
      {
        "id": "e4",
        "label": "Double",
        "mode": "explore",
        "values": {
          "a": "5",
          "r": "2",
          "n": 4
        }
      },
      {
        "id": "guided1",
        "label": "Guided: fraction",
        "mode": "guided",
        "values": {
          "a": "5",
          "r": "3/4",
          "n": 4
        },
        "question": "Find the common ratio and fourth term.",
        "answers": [
          "3/4",
          "135/64"
        ]
      },
      {
        "id": "challenge1",
        "label": "Negative ratio",
        "mode": "challenge",
        "values": {
          "a": "3",
          "r": "-1/2",
          "n": 5
        },
        "question": "Find next after 3,−3/2,3/4,−3/8.",
        "answers": [
          "3/16"
        ]
      },
      {
        "id": "challenge2",
        "label": "Positive ratio",
        "mode": "challenge",
        "values": {
          "a": "4",
          "r": "2/3",
          "n": 4
        },
        "question": "Find next after 4,8/3,16/9.",
        "answers": [
          "32/27"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S23",
    "title": "AP versus GP Graph Race",
    "ref": "8.4.1,8.6.2, pp.181–182,191–192",
    "phase": 2,
    "kind": "race",
    "controls": [
      {
        "key": "a",
        "label": "First term a",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "d",
        "label": "Difference d",
        "type": "rational",
        "min": -100,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "n",
        "label": "Number of terms",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 1
      },
      {
        "key": "r",
        "label": "Ratio r",
        "type": "rational",
        "min": -4,
        "max": 4,
        "nonzero": true
      },
      {
        "key": "log",
        "label": "Log scale (positive values only)",
        "type": "toggle"
      }
    ],
    "reason": "AP adds d and GP multiplies by r; r=1 gives a constant GP.",
    "wrong": "Every GP grows faster than every AP.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "3",
          "d": "3",
          "r": "2",
          "n": 5,
          "log": false
        }
      },
      {
        "id": "e1",
        "label": "Decreasing GP",
        "mode": "explore",
        "values": {
          "a": "3",
          "d": "3",
          "r": "1/2",
          "n": 5,
          "log": false
        }
      },
      {
        "id": "e2",
        "label": "Alternating",
        "mode": "explore",
        "values": {
          "a": "3",
          "d": "3",
          "r": "-1",
          "n": 5,
          "log": false
        }
      },
      {
        "id": "e3",
        "label": "Log comparison",
        "mode": "explore",
        "values": {
          "a": "3",
          "d": "3",
          "r": "2",
          "n": 5,
          "log": true
        }
      },
      {
        "id": "guided1",
        "label": "Guided: stage 4",
        "mode": "guided",
        "values": {
          "a": "3",
          "d": "3",
          "r": "2",
          "n": 4,
          "log": false
        },
        "question": "Enter AP and GP terms at n=4.",
        "answers": [
          "12",
          "24"
        ]
      },
      {
        "id": "challenge1",
        "label": "Stage 5",
        "mode": "challenge",
        "values": {
          "a": "3",
          "d": "3",
          "r": "2",
          "n": 5,
          "log": false
        },
        "question": "For a=3,d=3,r=2, enter AP and GP terms at n=5.",
        "answers": [
          "15",
          "48"
        ]
      },
      {
        "id": "challenge2",
        "label": "Constant GP",
        "mode": "challenge",
        "values": {
          "a": "3",
          "d": "3",
          "r": "1",
          "n": 5,
          "log": false
        },
        "question": "If ratio is 1, what is the common difference of the equivalent constant AP?",
        "answers": [
          "0"
        ]
      }
    ],
    "animation": "n"
  },
  {
    "id": "C08-S24",
    "title": "Sierpiński Triangle Construction",
    "ref": "8.6.1 Fig.8.7, pp.188–190",
    "phase": 2,
    "kind": "triangle",
    "controls": [
      {
        "key": "k",
        "label": "Stage",
        "type": "range",
        "min": 0,
        "max": 7,
        "step": 1
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "range",
        "min": 1,
        "max": 4,
        "step": 0.5
      },
      {
        "key": "holes",
        "label": "Outline removed regions",
        "type": "toggle"
      }
    ],
    "reason": "Each retained triangle makes three children with half side length and one-quarter area each.",
    "wrong": "The area triples each stage.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "k": 3,
          "zoom": 1,
          "holes": true
        }
      },
      {
        "id": "e1",
        "label": "Stage zero",
        "mode": "explore",
        "values": {
          "k": 0,
          "zoom": 1,
          "holes": true
        }
      },
      {
        "id": "e2",
        "label": "High detail",
        "mode": "explore",
        "values": {
          "k": 7,
          "zoom": 1,
          "holes": true
        }
      },
      {
        "id": "guided1",
        "label": "Guided: stage 3",
        "mode": "guided",
        "values": {
          "k": 3,
          "zoom": 1,
          "holes": true
        },
        "question": "Enter retained count and area fraction at stage 3.",
        "answers": [
          "27",
          "27/64"
        ]
      },
      {
        "id": "challenge1",
        "label": "Stages 4 and 5",
        "mode": "challenge",
        "values": {
          "k": 5,
          "zoom": 1,
          "holes": true
        },
        "question": "Enter retained counts for stages 4 and 5.",
        "answers": [
          "81",
          "243"
        ]
      },
      {
        "id": "challenge2",
        "label": "Stage 6",
        "mode": "challenge",
        "values": {
          "k": 6,
          "zoom": 1,
          "holes": true
        },
        "question": "Enter count and side fraction Lk/L0.",
        "answers": [
          "729",
          "1/64"
        ]
      }
    ],
    "animation": "k"
  },
  {
    "id": "C08-S26",
    "title": "Sierpiński Square Carpet Studio",
    "ref": "Exercise 8.3 Q7, p.194 Fig.8.12",
    "phase": 2,
    "kind": "carpet",
    "controls": [
      {
        "key": "k",
        "label": "Stage",
        "type": "range",
        "min": 0,
        "max": 5,
        "step": 1
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "type": "range",
        "min": 1,
        "max": 4,
        "step": 0.5
      },
      {
        "key": "holes",
        "label": "Outline removed regions",
        "type": "toggle"
      }
    ],
    "reason": "Eight of nine children are retained, so count ×8 and area ×8/9.",
    "wrong": "Removing one cell halves the area.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "k": 3,
          "zoom": 1,
          "holes": true
        }
      },
      {
        "id": "e1",
        "label": "Stage zero",
        "mode": "explore",
        "values": {
          "k": 0,
          "zoom": 1,
          "holes": true
        }
      },
      {
        "id": "e2",
        "label": "Stage two",
        "mode": "explore",
        "values": {
          "k": 2,
          "zoom": 1,
          "holes": true
        }
      },
      {
        "id": "guided1",
        "label": "Guided: stage 3",
        "mode": "guided",
        "values": {
          "k": 3,
          "zoom": 1,
          "holes": true
        },
        "question": "Enter retained count and area fraction at stage 3.",
        "answers": [
          "512",
          "512/729"
        ]
      },
      {
        "id": "challenge1",
        "label": "Stages 4 and 5",
        "mode": "challenge",
        "values": {
          "k": 5,
          "zoom": 1,
          "holes": true
        },
        "question": "Enter counts at stages 4 and 5.",
        "answers": [
          "4096",
          "32768"
        ]
      },
      {
        "id": "challenge2",
        "label": "Stage 4 area",
        "mode": "challenge",
        "values": {
          "k": 4,
          "zoom": 1,
          "holes": true
        },
        "question": "Enter the exact fraction of original area at stage 4.",
        "answers": [
          "4096/6561"
        ]
      }
    ],
    "animation": "k"
  },
  {
    "id": "C08-S27",
    "title": "Bouncing Ball Height Simulator",
    "ref": "8.6.2 Example 10 pp.192–193; Exercise 8.3 Q5",
    "phase": 2,
    "kind": "bounce",
    "controls": [
      {
        "key": "h",
        "label": "Initial height",
        "type": "rational",
        "min": 0,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "r",
        "label": "Height retention",
        "type": "rational",
        "min": 0,
        "max": 1,
        "nonzero": false
      },
      {
        "key": "threshold",
        "label": "Threshold",
        "type": "rational",
        "min": 0,
        "max": 100,
        "nonzero": false
      },
      {
        "key": "k",
        "label": "Bounce index",
        "type": "range",
        "min": 0,
        "max": 20,
        "step": 1
      },
      {
        "key": "unit",
        "label": "Height unit",
        "type": "select",
        "options": [
          "ft",
          "m"
        ]
      },
      {
        "key": "motion",
        "label": "Within-bounce animation",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.05
      }
    ],
    "reason": "Multiply the unrounded height by r each bounce; compare strictly below threshold.",
    "wrong": "Round each height before computing the next bounce.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "h": "24",
          "r": "3/4",
          "threshold": "4",
          "k": 7,
          "unit": "ft",
          "motion": 1
        }
      },
      {
        "id": "e1",
        "label": "Release",
        "mode": "explore",
        "values": {
          "h": "24",
          "r": "3/4",
          "threshold": "4",
          "k": 0,
          "unit": "ft",
          "motion": 1
        }
      },
      {
        "id": "e2",
        "label": "80 m",
        "mode": "explore",
        "values": {
          "h": "80",
          "r": "3/5",
          "threshold": "10",
          "k": 5,
          "unit": "m",
          "motion": 1
        }
      },
      {
        "id": "e3",
        "label": "Exact boundary",
        "mode": "explore",
        "values": {
          "h": "8",
          "r": "1/2",
          "threshold": "1",
          "k": 3,
          "unit": "m",
          "motion": 1
        }
      },
      {
        "id": "guided1",
        "label": "Guided: 24 ft",
        "mode": "guided",
        "values": {
          "h": "24",
          "r": "3/4",
          "threshold": "4",
          "k": 7,
          "unit": "ft",
          "motion": 1
        },
        "question": "Enter first bounce index strictly below 4 ft.",
        "answers": [
          "7"
        ]
      },
      {
        "id": "challenge1",
        "label": "80 m model",
        "mode": "challenge",
        "values": {
          "h": "80",
          "r": "3/5",
          "threshold": "10",
          "k": 5,
          "unit": "m",
          "motion": 1
        },
        "question": "Enter fifth peak (m) and first index below 10 m.",
        "answers": [
          "6.2208",
          "5"
        ]
      },
      {
        "id": "challenge2",
        "label": "Fourth peak",
        "mode": "challenge",
        "values": {
          "h": "24",
          "r": "3/4",
          "threshold": "4",
          "k": 4,
          "unit": "ft",
          "motion": 1
        },
        "question": "Enter exact fourth peak in feet.",
        "answers": [
          "7.59375"
        ]
      },
      {
        "id": "challenge3",
        "label": "Fifth peak",
        "mode": "challenge",
        "values": {
          "h": "24",
          "r": "3/4",
          "threshold": "4",
          "k": 5,
          "unit": "ft",
          "motion": 1
        },
        "question": "Enter exact fifth peak in feet.",
        "answers": [
          "5.6953125"
        ]
      },
      {
        "id": "challenge4",
        "label": "Path distance",
        "mode": "challenge",
        "values": {
          "h": "8",
          "r": "1/2",
          "threshold": "1",
          "k": 2,
          "unit": "m",
          "motion": 1
        },
        "question": "Total path from release to second peak (m)?",
        "answers": [
          "18"
        ]
      }
    ],
    "animation": "k"
  }
];
export function initial(sim,id){const p=sim.presets.find(p=>p.id===id)||sim.presets[0];return {preset:p.id,values:{...p.values}};}
export function visibleControls(sim,v){return sim.controls.filter(c=>!(sim.kind==='vir'&&c.key==='page'&&v.n<=4)).map(c=>sim.kind==='apgraph'&&['i','j'].includes(c.key)?{...c,max:v.n}:c);}
export function patchValues(sim,v,p){try{for(const [key,value] of Object.entries(p)){const c=sim.controls.find(x=>x.key===key);if(!c)throw Error('Unknown control');if(c.type==='range'&&(!Number.isFinite(value)||value<c.min||value>c.max||Math.abs((value-c.min)/c.step-Math.round((value-c.min)/c.step))>1e-7))throw Error('Value outside supported control range');if(c.type==='select'&&!c.options.includes(value))throw Error('Invalid choice');if(c.type==='toggle'&&typeof value!=='boolean')throw Error('Invalid toggle');if(c.type==='rational')param(value,c);}
const values={...v,...p};if(sim.kind==='apgraph'&&'n' in p){values.i=Math.min(values.i,values.n);values.j=Math.min(values.j,values.n);if(values.i===values.j)values.i=values.j===1?2:1;}
if(sim.kind==='vir'&&('n' in p||'last' in p))values.page=0;
if(sim.kind==='race'&&values.log){const a=parse(values.a),d=parse(values.d),r=parse(values.r);if(num(a)<=0||num(r)<=0||num(a)+(values.n-1)*num(d)<=0)throw Error('Log view requires every plotted term to be positive. Turn log off first.');}
solve(sim.kind,values);return {values};}catch(e){return {error:e.message};}}
