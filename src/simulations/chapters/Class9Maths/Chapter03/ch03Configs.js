import {solve,parse,num,str} from "./wnMath.js";
export const WN_SIMS = [
  {
    "id": "CH03-S04",
    "num": "04",
    "kind": "wallet",
    "title": "Fortune and Debt Wallet",
    "reference": "3.3, pp. 45–46; Exercise 3.2",
    "phase": 1,
    "idea": "Opposite signed amounts cancel; removing debt increases the balance.",
    "controls": [
      {
        "key": "assets",
        "label": "Wealth",
        "min": 0,
        "max": 5000,
        "step": 5,
        "type": "number"
      },
      {
        "key": "debt",
        "label": "Debt magnitude",
        "min": 0,
        "max": 5000,
        "step": 5,
        "type": "number"
      },
      {
        "key": "amount",
        "label": "Transaction amount",
        "min": 1,
        "max": 2000,
        "step": 1,
        "type": "number"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "assets": 750,
          "debt": 850,
          "amount": 100
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "assets": 750,
          "debt": 850,
          "amount": 100
        }
      },
      {
        "id": "ex2",
        "label": "Start −850",
        "mode": "explore",
        "values": {
          "assets": 0,
          "debt": 850,
          "amount": 1200
        }
      },
      {
        "id": "ex3",
        "label": "Cancel debt",
        "mode": "explore",
        "values": {
          "assets": 15,
          "debt": 5,
          "amount": 5
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "assets": 15,
          "debt": 5,
          "amount": 5
        },
        "prompt": "Start at 10 with a debt of 5 included. Cancel that debt. New balance?",
        "answer": "15",
        "answerType": "rational",
        "hint": "Subtracting a negative adds its magnitude.",
        "reason": "Removing a liability raises the balance.",
        "wrong": "Removing a liability lowers the balance."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "assets": 2,
          "debt": 0,
          "amount": 6
        },
        "prompt": "Start at 2 and add −6. What is the balance?",
        "answer": "-4",
        "answerType": "rational",
        "hint": "Move six units left.",
        "reason": "Adding a negative moves left.",
        "wrong": "Adding a negative moves right."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "assets": 750,
          "debt": 850,
          "amount": 100
        },
        "prompt": "Start −850, add 1200, subtract 450. Final balance?",
        "answer": "-100",
        "answerType": "rational",
        "hint": "Combine the three signed amounts.",
        "reason": "A withdrawal is a negative change.",
        "wrong": "All amounts should be added as positive."
      }
    ]
  },
  {
    "id": "CH03-S05",
    "num": "05",
    "kind": "integer",
    "title": "Integer Operations and Sign Rules",
    "reference": "3.3.1, pp. 45–46",
    "phase": 1,
    "idea": "Subtraction adds the opposite; division reverses multiplication.",
    "controls": [
      {
        "key": "a",
        "label": "First integer",
        "min": -12,
        "max": 12,
        "step": 1,
        "type": "number"
      },
      {
        "key": "b",
        "label": "Second integer",
        "min": -12,
        "max": 12,
        "step": 1,
        "type": "number"
      },
      {
        "key": "op",
        "label": "Operation",
        "type": "select",
        "options": [
          [
            "+",
            "+"
          ],
          [
            "−",
            "−"
          ],
          [
            "×",
            "×"
          ],
          [
            "÷",
            "÷"
          ]
        ]
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "a": 3,
          "b": -4,
          "op": "×",
          "step": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 3,
          "b": -4,
          "op": "×",
          "step": 0
        }
      },
      {
        "id": "ex2",
        "label": "Two negatives",
        "mode": "explore",
        "values": {
          "a": -3,
          "b": -4,
          "op": "×",
          "step": 0
        }
      },
      {
        "id": "ex3",
        "label": "Noninteger quotient",
        "mode": "explore",
        "values": {
          "a": 3,
          "b": 4,
          "op": "÷",
          "step": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": -8,
          "b": -7,
          "op": "×",
          "step": 0
        },
        "prompt": "Calculate (−8) × (−7).",
        "answer": "56",
        "answerType": "rational",
        "hint": "Two negative factors give a positive product.",
        "reason": "Two negative factors give a positive product.",
        "wrong": "Any negative factor makes the product negative."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": 0,
          "b": -14,
          "op": "−",
          "step": 0
        },
        "prompt": "Calculate 0 − (−14).",
        "answer": "14",
        "answerType": "rational",
        "hint": "Subtract the opposite of −14.",
        "reason": "Subtracting a negative adds its opposite.",
        "wrong": "Subtraction always decreases the value."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "a": -20,
          "b": 4,
          "op": "÷",
          "step": 0
        },
        "prompt": "Calculate (−20) ÷ 4.",
        "answer": "-5",
        "answerType": "rational",
        "hint": "Find the number that times 4 is −20.",
        "reason": "Unlike signs give a negative quotient.",
        "wrong": "Division always produces a positive result."
      }
    ]
  },
  {
    "id": "CH03-S07",
    "num": "07",
    "kind": "equivalence",
    "title": "Fraction Partition and Equivalence Studio",
    "reference": "3.4, pp. 46–49; Exercise 3.3 Q1",
    "phase": 1,
    "idea": "Equivalent fractions name the same point; multiply both terms by the same nonzero factor.",
    "controls": [
      {
        "key": "p",
        "label": "First numerator",
        "min": -24,
        "max": 24,
        "step": 1,
        "type": "number"
      },
      {
        "key": "q",
        "label": "First denominator",
        "min": 1,
        "max": 24,
        "step": 1,
        "type": "number"
      },
      {
        "key": "u",
        "label": "Second numerator",
        "min": -24,
        "max": 24,
        "step": 1,
        "type": "number"
      },
      {
        "key": "w",
        "label": "Second denominator",
        "min": 1,
        "max": 24,
        "step": 1,
        "type": "number"
      },
      {
        "key": "factor",
        "label": "Common factor",
        "min": 2,
        "max": 5,
        "step": 1,
        "type": "number"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "p": 2,
          "q": 3,
          "u": 4,
          "w": 6,
          "factor": 2
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "p": 2,
          "q": 3,
          "u": 4,
          "w": 6,
          "factor": 2
        }
      },
      {
        "id": "ex2",
        "label": "Simplify 12/30",
        "mode": "explore",
        "values": {
          "p": 12,
          "q": 30,
          "u": 2,
          "w": 5,
          "factor": 2
        }
      },
      {
        "id": "ex3",
        "label": "Negative denominator",
        "mode": "explore",
        "values": {
          "p": 3,
          "q": -5,
          "u": -6,
          "w": 10,
          "factor": 2
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "p": -3,
          "q": 5,
          "u": -6,
          "w": 10,
          "factor": 2
        },
        "prompt": "Complete −3/5 = ?/10.",
        "answer": "-6",
        "answerType": "rational",
        "hint": "Multiply numerator and denominator by 2.",
        "reason": "Scaling both terms preserves the value.",
        "wrong": "Scale the denominator only."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "p": 9,
          "q": 3,
          "u": 3,
          "w": 1,
          "factor": 2
        },
        "prompt": "Simplify 9/3.",
        "answer": "3",
        "answerType": "rational",
        "hint": "Divide both terms by 3.",
        "reason": "A denominator of one represents an integer.",
        "wrong": "Every fraction is noninteger."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "p": 12,
          "q": 30,
          "u": 2,
          "w": 5,
          "factor": 2
        },
        "prompt": "Simplify 12/30.",
        "answer": "2/5",
        "answerType": "rational",
        "hint": "Divide both terms by their gcd, 6.",
        "reason": "Cross products of equivalent fractions are equal.",
        "wrong": "Equivalent fractions must have identical numerators."
      }
    ]
  },
  {
    "id": "CH03-S08",
    "num": "08",
    "kind": "addition",
    "title": "Rational Addition and Subtraction Lab",
    "reference": "3.4, pp. 48–50; Exercise 3.3 Q2–3",
    "phase": 1,
    "idea": "Rewrite both fractions using equal-sized pieces before adding or subtracting.",
    "controls": [
      {
        "key": "a",
        "label": "First fraction",
        "type": "fraction"
      },
      {
        "key": "b",
        "label": "Second fraction",
        "type": "fraction"
      },
      {
        "key": "op",
        "label": "Operation",
        "type": "select",
        "options": [
          [
            "+",
            "+"
          ],
          [
            "−",
            "−"
          ]
        ]
      },
      {
        "key": "common",
        "label": "Common denominator (0 = LCM)",
        "min": 0,
        "max": 240,
        "step": 1,
        "type": "number"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "a": "2/5",
          "b": "3/10",
          "op": "+",
          "common": 0,
          "step": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "2/5",
          "b": "3/10",
          "op": "+",
          "common": 0,
          "step": 0
        }
      },
      {
        "id": "ex2",
        "label": "Subtract",
        "mode": "explore",
        "values": {
          "a": "5/6",
          "b": "1/4",
          "op": "−",
          "common": 0,
          "step": 0
        }
      },
      {
        "id": "ex3",
        "label": "Signed sum",
        "mode": "explore",
        "values": {
          "a": "-4/7",
          "b": "3/14",
          "op": "+",
          "common": 0,
          "step": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": "-4/7",
          "b": "3/14",
          "op": "+",
          "common": 0,
          "step": 0
        },
        "prompt": "Calculate −4/7 + 3/14.",
        "answer": "-5/14",
        "answerType": "rational",
        "hint": "Use denominator 14.",
        "reason": "Combine signed numerators over a common denominator.",
        "wrong": "Add the denominators as well."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": "-7/9",
          "b": "-2/3",
          "op": "−",
          "common": 0,
          "step": 0
        },
        "prompt": "Calculate −7/9 − (−2/3).",
        "answer": "-1/9",
        "answerType": "rational",
        "hint": "Rewrite −2/3 as −6/9.",
        "reason": "Subtracting a negative adds its opposite.",
        "wrong": "Ignore the second negative sign."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "a": "5/6",
          "b": "1/4",
          "op": "−",
          "common": 0,
          "step": 0
        },
        "prompt": "Calculate 5/6 − 1/4.",
        "answer": "7/12",
        "answerType": "rational",
        "hint": "LCM of 6 and 4 is 12.",
        "reason": "Use equal-size fraction pieces.",
        "wrong": "Subtract denominators directly."
      }
    ]
  },
  {
    "id": "CH03-S09",
    "num": "09",
    "kind": "product",
    "title": "Rational Multiplication and Division Lab",
    "reference": "3.4, pp. 48–50; Exercise 3.3 Q4–5",
    "phase": 1,
    "idea": "Multiplication takes a fraction of a fraction; division multiplies by the reciprocal.",
    "controls": [
      {
        "key": "a",
        "label": "First fraction",
        "type": "fraction"
      },
      {
        "key": "b",
        "label": "Second fraction",
        "type": "fraction"
      },
      {
        "key": "op",
        "label": "Operation",
        "type": "select",
        "options": [
          [
            "×",
            "×"
          ],
          [
            "÷",
            "÷"
          ]
        ]
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "a": "2/3",
          "b": "3/10",
          "op": "×",
          "step": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "2/3",
          "b": "3/10",
          "op": "×",
          "step": 0
        }
      },
      {
        "id": "ex2",
        "label": "Ribbon division",
        "mode": "explore",
        "values": {
          "a": "2/3",
          "b": "3/10",
          "op": "÷",
          "step": 0
        }
      },
      {
        "id": "ex3",
        "label": "Signed factors",
        "mode": "explore",
        "values": {
          "a": "-4/7",
          "b": "5/14",
          "op": "÷",
          "step": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": "-4/7",
          "b": "5/14",
          "op": "÷",
          "step": 0
        },
        "prompt": "Calculate −4/7 ÷ 5/14.",
        "answer": "-8/5",
        "answerType": "rational",
        "hint": "Multiply −4/7 by 14/5.",
        "reason": "Invert the nonzero divisor only.",
        "wrong": "Invert both operands."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": "7/11",
          "b": "5/8",
          "op": "×",
          "step": 0
        },
        "prompt": "Calculate 7/11 × 5/8.",
        "answer": "35/88",
        "answerType": "rational",
        "hint": "Multiply numerators and denominators.",
        "reason": "Multiply corresponding terms.",
        "wrong": "Add corresponding terms."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "a": "2/3",
          "b": "3/10",
          "op": "÷",
          "step": 0
        },
        "prompt": "Calculate 2/3 ÷ 3/10.",
        "answer": "20/9",
        "answerType": "rational",
        "hint": "Use the reciprocal 10/3.",
        "reason": "Division asks how many divisor-length pieces fit.",
        "wrong": "Division must make the number smaller."
      }
    ]
  },
  {
    "id": "CH03-S11",
    "num": "11",
    "kind": "line",
    "title": "Rational Number Line Explorer",
    "reference": "3.4.1, pp. 50–51; Figs. 3.3–3.7",
    "phase": 1,
    "idea": "The denominator sets equal parts per unit; the numerator gives signed steps.",
    "controls": [
      {
        "key": "p",
        "label": "Numerator",
        "min": -30,
        "max": 30,
        "step": 1,
        "type": "number"
      },
      {
        "key": "q",
        "label": "Denominator",
        "min": 1,
        "max": 20,
        "step": 1,
        "type": "number"
      },
      {
        "key": "zoom",
        "label": "View half-span",
        "min": 1,
        "max": 10,
        "step": 1,
        "type": "number"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "p": 3,
          "q": 4,
          "zoom": 2,
          "step": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "p": 3,
          "q": 4,
          "zoom": 2,
          "step": 0
        }
      },
      {
        "id": "ex2",
        "label": "Negative improper",
        "mode": "explore",
        "values": {
          "p": -7,
          "q": 4,
          "zoom": 2,
          "step": 0
        }
      },
      {
        "id": "ex3",
        "label": "Positive improper",
        "mode": "explore",
        "values": {
          "p": 9,
          "q": 4,
          "zoom": 2,
          "step": 0
        }
      },
      {
        "id": "ex4",
        "label": "Normalize sign",
        "mode": "explore",
        "values": {
          "p": 5,
          "q": -4,
          "zoom": 2,
          "step": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "p": 8,
          "q": 5,
          "zoom": 2,
          "step": 0
        },
        "prompt": "Enter the coordinate eight fifths.",
        "answer": "8/5",
        "answerType": "rational",
        "hint": "Move eight fifth-unit steps right.",
        "reason": "A positive numerator with positive denominator moves right.",
        "wrong": "All fractions lie between zero and one."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "p": -5,
          "q": 4,
          "zoom": 2,
          "step": 0
        },
        "prompt": "Enter the coordinate negative five fourths.",
        "answer": "-5/4",
        "answerType": "rational",
        "hint": "Move five quarter-unit steps left.",
        "reason": "A negative value lies to the left of zero.",
        "wrong": "A negative value lies right of zero."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "p": -7,
          "q": 4,
          "zoom": 2,
          "step": 0
        },
        "prompt": "Between which consecutive integers is −7/4? Enter lower,upper.",
        "answer": "-2,-1",
        "answerType": "list",
        "hint": "−7/4 = −1.75.",
        "reason": "Number-line order increases to the right.",
        "wrong": "Negative numbers increase to the left."
      }
    ]
  },
  {
    "id": "CH03-S12",
    "num": "12",
    "kind": "distance",
    "title": "Absolute Value and Distance Lab",
    "reference": "3.4.1, pp. 51–52; Fig. 3.8",
    "phase": 1,
    "idea": "Distance is nonnegative; reversing the endpoints cannot change it.",
    "controls": [
      {
        "key": "a",
        "label": "Point A",
        "type": "fraction"
      },
      {
        "key": "b",
        "label": "Point B",
        "type": "fraction"
      },
      {
        "key": "mode",
        "label": "Distance mode",
        "type": "select",
        "options": [
          [
            "between",
            "between"
          ],
          [
            "zero",
            "zero"
          ]
        ]
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "a": "-4",
          "b": "3",
          "mode": "between"
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "-4",
          "b": "3",
          "mode": "between"
        }
      },
      {
        "id": "ex2",
        "label": "Distance from zero",
        "mode": "explore",
        "values": {
          "a": "-3/4",
          "b": "3",
          "mode": "zero"
        }
      },
      {
        "id": "ex3",
        "label": "Coincident",
        "mode": "explore",
        "values": {
          "a": "2",
          "b": "2",
          "mode": "between"
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": "-5/4",
          "b": "2/3",
          "mode": "between"
        },
        "prompt": "Distance between −5/4 and 2/3?",
        "answer": "23/12",
        "answerType": "rational",
        "hint": "Use |a−b| with denominator 12.",
        "reason": "Distance is the absolute difference.",
        "wrong": "Distance is always a signed difference."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": "-3/4",
          "b": "3",
          "mode": "zero"
        },
        "prompt": "Distance from zero to −3/4?",
        "answer": "3/4",
        "answerType": "rational",
        "hint": "Take absolute value.",
        "reason": "Distance cannot be negative.",
        "wrong": "Negative coordinates imply negative distance."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "a": "3",
          "b": "-4",
          "mode": "between"
        },
        "prompt": "Distance from 3 to −4?",
        "answer": "7",
        "answerType": "rational",
        "hint": "Reverse endpoints of the guided example.",
        "reason": "Swapping endpoints preserves distance.",
        "wrong": "Swapping endpoints changes the sign of distance."
      }
    ]
  },
  {
    "id": "CH03-S13",
    "num": "13",
    "kind": "density",
    "title": "Infinite Fraction Zoom",
    "reference": "3.4.2, pp. 52–53; Exercise 3.4; end Q15",
    "phase": 2,
    "idea": "Every distinct rational pair has another rational strictly between them.",
    "controls": [
      {
        "key": "a",
        "label": "Left rational",
        "type": "fraction"
      },
      {
        "key": "b",
        "label": "Right rational",
        "type": "fraction"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "a": "1",
          "b": "2",
          "depth": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "1",
          "b": "2",
          "depth": 0
        }
      },
      {
        "id": "ex2",
        "label": "Cross zero",
        "mode": "explore",
        "values": {
          "a": "-1/2",
          "b": "1/4",
          "depth": 0
        }
      },
      {
        "id": "ex3",
        "label": "Small gap",
        "mode": "explore",
        "values": {
          "a": "1/100",
          "b": "1/99",
          "depth": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": "-1/2",
          "b": "1/4",
          "depth": 0
        },
        "prompt": "Give three distinct rationals strictly between −1/2 and 1/4, comma separated.",
        "answer": "-1/2,1/4",
        "answerType": "between",
        "hint": "Try repeated midpoints or use a common denominator.",
        "reason": "The midpoint lies strictly inside distinct endpoints.",
        "wrong": "A smallest positive rational gap exists."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": "1",
          "b": "2",
          "depth": 0
        },
        "prompt": "Midpoint of 1 and 2?",
        "answer": "3/2",
        "answerType": "rational",
        "hint": "Add the endpoints and divide by two.",
        "reason": "Averaging produces equal positive half-gaps.",
        "wrong": "Adding endpoints alone produces the midpoint."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "a": "1",
          "b": "3/2",
          "depth": 0
        },
        "prompt": "Midpoint of 1 and 3/2?",
        "answer": "5/4",
        "answerType": "rational",
        "hint": "Use a common denominator before averaging.",
        "reason": "The midpoint rule can be repeated indefinitely in mathematics.",
        "wrong": "A finite zoom proves there are no more rationals."
      }
    ]
  },
  {
    "id": "CH03-S15",
    "num": "15",
    "kind": "square",
    "title": "Unit Square Diagonal Discovery",
    "reference": "3.5, p. 53; Fig. 3.10",
    "phase": 2,
    "idea": "Pythagoras gives the exact diagonal; a decimal measurement is an approximation.",
    "controls": [
      {
        "key": "side",
        "label": "Square side",
        "type": "fraction"
      },
      {
        "key": "squares",
        "label": "Show area overlays",
        "type": "check"
      },
      {
        "key": "exact",
        "label": "Exact labels",
        "type": "check"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "side": "1",
          "squares": true,
          "exact": true
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "side": "1",
          "squares": true,
          "exact": true
        }
      },
      {
        "id": "ex2",
        "label": "Side 3",
        "mode": "explore",
        "values": {
          "side": "3",
          "squares": true,
          "exact": true
        }
      },
      {
        "id": "ex3",
        "label": "Side 3/2",
        "mode": "explore",
        "values": {
          "side": "3/2",
          "squares": true,
          "exact": true
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "side": "3",
          "squares": true,
          "exact": true
        },
        "prompt": "Exact diagonal of a square with side 3?",
        "answer": "3√2",
        "answerType": "radical",
        "hint": "d² = 9 + 9.",
        "reason": "The diagonal is the hypotenuse.",
        "wrong": "The diagonal equals twice the side."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "side": "1",
          "squares": true,
          "exact": true
        },
        "prompt": "For a unit square, what is d²?",
        "answer": "2",
        "answerType": "rational",
        "hint": "Add the two unit-side squares.",
        "reason": "The right angle permits Pythagoras.",
        "wrong": "Add the two side lengths to get d."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "side": "2",
          "squares": true,
          "exact": true
        },
        "prompt": "Exact diagonal for side 2?",
        "answer": "2√2",
        "answerType": "radical",
        "hint": "d²=8.",
        "reason": "A finite decimal cannot prove irrationality.",
        "wrong": "A finite measured decimal proves irrationality."
      }
    ]
  },
  {
    "id": "CH03-S17",
    "num": "17",
    "kind": "compass",
    "title": "Virtual Compass: Construct Irrational Lengths",
    "reference": "3.5.2, pp. 55–56; Fig. 3.11",
    "phase": 2,
    "idea": "A unit perpendicular extends √n to √(n+1); the compass transfers that exact radius.",
    "controls": [
      {
        "key": "n",
        "label": "Squared base length n",
        "min": 1,
        "max": 24,
        "step": 1,
        "type": "number"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "n": 1,
          "step": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 1,
          "step": 0
        }
      },
      {
        "id": "ex2",
        "label": "Construct √3",
        "mode": "explore",
        "values": {
          "n": 2,
          "step": 0
        }
      },
      {
        "id": "ex3",
        "label": "Construct √5",
        "mode": "explore",
        "values": {
          "n": 4,
          "step": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "n": 2,
          "step": 0
        },
        "prompt": "Exact hypotenuse with legs √2 and 1?",
        "answer": "√3",
        "answerType": "radical",
        "hint": "Square both legs and add.",
        "reason": "A unit perpendicular adds one to squared length.",
        "wrong": "Add one to the length directly."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "n": 4,
          "step": 0
        },
        "prompt": "Exact hypotenuse with legs 2 and 1?",
        "answer": "√5",
        "answerType": "radical",
        "hint": "2²+1²=5.",
        "reason": "The compass preserves the hypotenuse length.",
        "wrong": "The compass changes the radius when rotated."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "n": 1,
          "step": 0
        },
        "prompt": "Construct √2. What radius must the compass keep?",
        "answer": "√2",
        "answerType": "radical",
        "hint": "Use the unit right triangle.",
        "reason": "The positive intersection with the number line has the same radius.",
        "wrong": "The arc endpoint is chosen by visual guess."
      }
    ]
  },
  {
    "id": "CH03-S18",
    "num": "18",
    "kind": "spiral",
    "title": "Square Root Spiral Builder",
    "reference": "3.5.2 p. 56; end Q16 p. 66, Fig. 3.14",
    "phase": 3,
    "idea": "Every new perpendicular unit leg increases squared radius by one.",
    "controls": [
      {
        "key": "n",
        "label": "Radius index",
        "min": 1,
        "max": 40,
        "step": 1,
        "type": "number"
      },
      {
        "key": "rotation",
        "label": "Rotation (degrees)",
        "min": 0,
        "max": 360,
        "step": 15,
        "type": "number"
      },
      {
        "key": "zoom",
        "label": "Zoom",
        "min": 0.5,
        "max": 1,
        "step": 0.1,
        "type": "number"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "n": 5,
          "rotation": 0,
          "zoom": 1
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 5,
          "rotation": 0,
          "zoom": 1
        }
      },
      {
        "id": "ex2",
        "label": "First triangle",
        "mode": "explore",
        "values": {
          "n": 2,
          "rotation": 0,
          "zoom": 1
        }
      },
      {
        "id": "ex3",
        "label": "Radius √8",
        "mode": "explore",
        "values": {
          "n": 8,
          "rotation": 0,
          "zoom": 1
        }
      },
      {
        "id": "ex4",
        "label": "Full spiral",
        "mode": "explore",
        "values": {
          "n": 25,
          "rotation": 0,
          "zoom": 1
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "n": 8,
          "rotation": 0,
          "zoom": 1
        },
        "prompt": "Next radius after √8?",
        "answer": "3",
        "answerType": "radical",
        "hint": "√(8+1)=√9.",
        "reason": "The new squared radius increases by one.",
        "wrong": "The new radius increases by exactly one."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "n": 9,
          "rotation": 0,
          "zoom": 1
        },
        "prompt": "Is √9 rational or irrational?",
        "answer": "rational",
        "answerType": "text",
        "hint": "√9=3.",
        "reason": "A perfect square has an integer square root.",
        "wrong": "All square roots are irrational."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "n": 5,
          "rotation": 0,
          "zoom": 1
        },
        "prompt": "What is the new leg length at every stage?",
        "answer": "1",
        "answerType": "rational",
        "hint": "The construction uses a unit perpendicular.",
        "reason": "The new unit leg is perpendicular to the old radius.",
        "wrong": "The new unit leg is parallel to the old radius."
      }
    ]
  },
  {
    "id": "CH03-S19",
    "num": "19",
    "kind": "pi",
    "title": "Pi Approximation and Madhava Series",
    "reference": "3.5.3, pp. 56–57",
    "phase": 3,
    "idea": "π is exact; finite alternating partial sums and rational approximations are not π.",
    "controls": [
      {
        "key": "n",
        "label": "Series terms",
        "min": 1,
        "max": 10000,
        "step": 1,
        "type": "number"
      },
      {
        "key": "d",
        "label": "Circle diameter",
        "type": "fraction"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "n": 4,
          "d": "4"
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "n": 4,
          "d": "4"
        }
      },
      {
        "id": "ex2",
        "label": "One term",
        "mode": "explore",
        "values": {
          "n": 1,
          "d": "4"
        }
      },
      {
        "id": "ex3",
        "label": "Two terms",
        "mode": "explore",
        "values": {
          "n": 2,
          "d": "4"
        }
      },
      {
        "id": "ex4",
        "label": "1000 terms",
        "mode": "explore",
        "values": {
          "n": 1000,
          "d": "4"
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "n": 2,
          "d": "4"
        },
        "prompt": "Exact second partial sum S₂?",
        "answer": "8/3",
        "answerType": "rational",
        "hint": "4(1−1/3).",
        "reason": "Even partial sums lie below π.",
        "wrong": "All partial sums lie above π."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "n": 4,
          "d": "4"
        },
        "prompt": "Exact fourth partial sum S₄?",
        "answer": "304/105",
        "answerType": "rational",
        "hint": "4(1−1/3+1/5−1/7).",
        "reason": "The alternating terms have decreasing magnitude.",
        "wrong": "The series adds all terms with positive signs."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "n": 4,
          "d": "4"
        },
        "prompt": "Is 22/7 exactly π? Enter yes or no.",
        "answer": "no",
        "answerType": "text",
        "hint": "22/7 is rational, π is irrational.",
        "reason": "A rational approximation is not an exact value of π.",
        "wrong": "A close decimal implies exact equality."
      }
    ]
  },
  {
    "id": "CH03-S20",
    "num": "20",
    "kind": "decimal",
    "title": "Long Division Remainder Machine",
    "reference": "3.6.1, pp. 57–58; Exercise 3.5 Q1–2",
    "phase": 1,
    "idea": "A zero remainder terminates; a repeated nonzero remainder repeats the decimal block.",
    "controls": [
      {
        "key": "a",
        "label": "Fraction",
        "type": "fraction"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "a": "3/8",
          "step": 0
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": "3/8",
          "step": 0
        }
      },
      {
        "id": "ex2",
        "label": "Repeating 5/11",
        "mode": "explore",
        "values": {
          "a": "5/11",
          "step": 0
        }
      },
      {
        "id": "ex3",
        "label": "Repeating 1/7",
        "mode": "explore",
        "values": {
          "a": "1/7",
          "step": 0
        }
      },
      {
        "id": "ex4",
        "label": "Leading zero cycle",
        "mode": "explore",
        "values": {
          "a": "1/11",
          "step": 0
        }
      },
      {
        "id": "ex5",
        "label": "Negative fraction",
        "mode": "explore",
        "values": {
          "a": "-4/15",
          "step": 0
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": "7/20",
          "step": 0
        },
        "prompt": "Decimal expansion of 7/20?",
        "answer": "0.35",
        "answerType": "rational",
        "hint": "Divide 7 by 20; stop when remainder is zero.",
        "reason": "A zero remainder terminates the expansion.",
        "wrong": "Every fraction repeats forever."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": "4/15",
          "step": 0
        },
        "prompt": "Decimal expansion of 4/15? Use 0.2(6) notation.",
        "answer": "0.2(6)",
        "answerType": "rational",
        "hint": "Track the repeated remainder after the first digit.",
        "reason": "Repeated nonzero remainder repeats subsequent digits.",
        "wrong": "Repeated nonzero remainder terminates division."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "a": "13/250",
          "step": 0
        },
        "prompt": "Decimal expansion of 13/250?",
        "answer": "0.052",
        "answerType": "rational",
        "hint": "Preserve zero digits during division.",
        "reason": "Zero quotient digits occupy a decimal place.",
        "wrong": "Leading decimal zero digits can be dropped."
      }
    ]
  },
  {
    "id": "CH03-S26",
    "num": "26",
    "kind": "sets",
    "title": "Real Number Universe",
    "reference": "3.7, pp. 62–64; Fig. 3.13; summary pp. 66–67",
    "phase": 1,
    "idea": "Natural ⊂ integer ⊂ rational ⊂ real; irrational numbers are real but not rational.",
    "controls": [
      {
        "key": "card",
        "label": "Number card",
        "type": "select",
        "options": [
          [
            "7",
            "7"
          ],
          [
            "0",
            "0"
          ],
          [
            "-3",
            "-3"
          ],
          [
            "3/4",
            "3/4"
          ],
          [
            "√2",
            "√2"
          ],
          [
            "π",
            "π"
          ],
          [
            "√81",
            "√81"
          ],
          [
            "-√9",
            "-√9"
          ],
          [
            "√-1",
            "√-1"
          ],
          [
            "0.(3)",
            "0.(3)"
          ],
          [
            "√9",
            "√9"
          ],
          [
            "-2/5",
            "-2/5"
          ]
        ]
      },
      {
        "key": "whole",
        "label": "Include whole-number set",
        "type": "check"
      },
      {
        "key": "exact",
        "label": "Exact labels",
        "type": "check"
      }
    ],
    "presets": [
      {
        "id": "guided",
        "label": "Guided example",
        "mode": "guided",
        "values": {
          "card": "7",
          "whole": true,
          "exact": true
        }
      },
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "card": "7",
          "whole": true,
          "exact": true
        }
      },
      {
        "id": "ex2",
        "label": "Irrational",
        "mode": "explore",
        "values": {
          "card": "√2",
          "whole": true,
          "exact": true
        }
      },
      {
        "id": "ex3",
        "label": "Repeating decimal",
        "mode": "explore",
        "values": {
          "card": "0.(3)",
          "whole": true,
          "exact": true
        }
      },
      {
        "id": "ex4",
        "label": "Zero",
        "mode": "explore",
        "values": {
          "card": "0",
          "whole": true,
          "exact": true
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "card": "-√9",
          "whole": true,
          "exact": true
        },
        "prompt": "Smallest set containing −√9?",
        "answer": "integer",
        "answerType": "text",
        "hint": "−√9=−3.",
        "reason": "Negative whole-valued numbers are integers.",
        "wrong": "Negative integers are natural numbers."
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "card": "√-1",
          "whole": true,
          "exact": true
        },
        "prompt": "Is √−1 real? Enter yes or no.",
        "answer": "no",
        "answerType": "text",
        "hint": "No real square is negative.",
        "reason": "A square of a real number cannot be negative.",
        "wrong": "Every square root is real."
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "card": "0.(3)",
          "whole": true,
          "exact": true
        },
        "prompt": "Write 0.(3) as a rational fraction.",
        "answer": "1/3",
        "answerType": "rational",
        "hint": "Let x=0.(3), then 10x−x=3.",
        "reason": "A repeating decimal represents a rational number.",
        "wrong": "An infinite decimal is always irrational."
      }
    ]
  }
];
export function initial(sim,id='guided'){const preset=sim.presets.find(p=>p.id===id)||sim.presets[0];return {preset:preset.id,values:{...preset.values}};}
export function patchValues(sim,v,p){try{const next={...v,...p};for(const c of sim.controls){const raw=next[c.key];if(!(c.key in p))continue;if(c.type==='number'){const x=Number(raw);if(!Number.isFinite(x)||x<c.min||x>c.max||Math.abs((x-c.min)/c.step-Math.round((x-c.min)/c.step))>1e-7)throw Error(c.label+' outside supported range');next[c.key]=x;}if(c.type==='fraction'){const x=parse(raw);if(Math.abs(num(x))>1000||(sim.kind!=='density'&&x.d>10000n))throw Error('Use magnitude ≤1000 and denominator ≤10000.');next[c.key]=str(x);}if(c.type==='select'&&!c.options.some(o=>o[0]===raw))throw Error('Invalid option');}
// Density can retain huge exact denominators during successive midpoint operations.
if(sim.kind==='density'){for(const k of ['a','b'])next[k]=str(parse(p[k]??v[k]));}
if(sim.kind==='integer'&&(!Number.isInteger(next.a)||!Number.isInteger(next.b)))throw Error('Integer operands required');
if(sim.kind==='square'&&num(parse(next.side))<=0||sim.kind==='pi'&&num(parse(next.d))<=0)throw Error('Use a positive length');
if(sim.kind==='addition'&&('a'in p||'b'in p)&&!('common'in p))next.common=0;
if(['decimal','line','compass','integer','addition','product'].includes(sim.kind)&&!('step'in p))next.step=0;
if(sim.kind==='equivalence'&&[next.q,next.w].some(x=>x===0))throw Error('Denominator cannot be zero');
if(sim.kind==='sets'&&('card'in p||'whole'in p))next.placement='';
if(sim.kind==='line'&&next.q===0)throw Error('Denominator cannot be zero');
solve(sim.kind,next);return {values:next};}catch(e){return {error:e.message};}}
const guided={wallet:['Start −850, add 1200, subtract 450. Predict balance.','-100'],integer:['Predict 3 × (−4).','-12'],equivalence:['Are 2/3 and 4/6 equal? Enter yes or no.','yes','text'],addition:['Predict 2/5 + 3/10.','7/10'],product:['Predict 2/3 × 3/10.','1/5'],line:['What coordinate is three fourths?','3/4'],distance:['Distance from −4 to 3?','7'],density:['Midpoint of 1 and 2?','3/2'],square:['Exact unit square diagonal?','√2','radical'],compass:['Exact hypotenuse with legs 1 and 1?','√2','radical'],spiral:['After √4, what is the next radius?','√5','radical'],pi:['Exact fourth partial sum?','304/105'],decimal:['Decimal expansion of 3/8?','0.375'],sets:['Smallest set containing 7?','Natural','text']};
for(const s of WN_SIMS){if(s.kind==='decimal'){for(const p of s.presets.filter(p=>p.mode==='challenge'))p.answerType='decimal';}if(s.kind==='sets'){for(const p of s.presets)p.values.placement='';}if(s.kind==='wallet'){for(const c of s.controls.filter(c=>['assets','debt'].includes(c.key)))c.step=1;}if(s.kind==='equivalence'){for(const c of s.controls){if(['p','u'].includes(c.key)){c.min=-120;c.max=120;}if(['q','w'].includes(c.key)){c.min=-120;c.max=120;}}}if(s.kind==='line'){s.controls.find(c=>c.key==='q').min=-20;}const [prompt,answer,answerType='rational']=guided[s.kind];Object.assign(s.presets[0],{prompt,answer,answerType,hint:s.idea});}
