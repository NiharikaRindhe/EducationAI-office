import {solve} from "./paMath.js";
export const PA_SIMS = [
  {
    "id": "C06-S01",
    "title": "Boundary Walker",
    "ref": "6.1, p.119",
    "phase": 1,
    "kind": "walk",
    "controls": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "options": [
          "rectangle",
          "square",
          "triangle"
        ]
      },
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 1,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 1,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      },
      {
        "key": "speed",
        "label": "Playback speed",
        "type": "range",
        "min": 1,
        "max": 5,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "rectangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 2,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "rectangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 2,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Predict perimeter and area (comma separated).",
        "answers": [
          20,
          24
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 5,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "square",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 2,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Square side 5: perimeter?",
        "answers": [
          20
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": 7,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "rectangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 2,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Rectangle 7 by 3: perimeter, area?",
        "answers": [
          20,
          21
        ]
      }
    ],
    "reason": "Count every exterior edge once; area measures the interior.",
    "wrong": "Perimeter is the product of two sides.",
    "animation": "progress"
  },
  {
    "id": "C06-S02",
    "title": "Perimeter Ratio and Scale Lab",
    "ref": "6.1–6.2, pp.119–120",
    "phase": 1,
    "kind": "scale",
    "controls": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "options": [
          "square",
          "triangle",
          "circle"
        ]
      },
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "k",
        "label": "Scale factor",
        "type": "range",
        "min": 0.5,
        "max": 5,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 2,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "square",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 2,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "square",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "What is the perimeter/side ratio for both squares?",
        "answers": [
          4
        ]
      },
      {
        "id": "extra0",
        "label": "Circles",
        "mode": "explore",
        "values": {
          "a": 2,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "circle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 9,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "triangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Equilateral triangle perimeter 27: side?",
        "answers": [
          9
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": 2,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "circle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "If diameter doubles, circumference is multiplied by what?",
        "answers": [
          2
        ]
      }
    ],
    "reason": "Every length is multiplied by the same positive factor.",
    "wrong": "The perimeter ratio depends on the size.",
    "animation": null
  },
  {
    "id": "C06-S03",
    "title": "Thread Around a Cotton Reel",
    "ref": "6.2, p.120",
    "phase": 1,
    "kind": "reel",
    "controls": [
      {
        "key": "d",
        "label": "Diameter (cm)",
        "type": "range",
        "min": 1,
        "max": 10,
        "step": 1
      },
      {
        "key": "n",
        "label": "Wraps",
        "type": "range",
        "min": 1,
        "max": 20,
        "step": 1
      },
      {
        "key": "round",
        "label": "Round ruler to 1 cm",
        "type": "bool"
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 2,
          "theta": 90,
          "n": 20,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 2,
          "theta": 90,
          "n": 20,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Predict ideal thread length in cm to two decimals.",
        "answers": [
          125.66
        ]
      },
      {
        "id": "extra0",
        "label": "One wrap",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 2,
          "theta": 90,
          "n": 1,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": true,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 10,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": true,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "D=5 cm, 10 wraps, measured length 157 cm: estimate π.",
        "answers": [
          3.14
        ]
      }
    ],
    "reason": "Divide the measured length by wraps × diameter.",
    "wrong": "Divide the length by diameter only.",
    "animation": "progress"
  },
  {
    "id": "C06-S04",
    "title": "Archimedes Polygon Bounds",
    "ref": "6.2, pp.121–122",
    "phase": 2,
    "kind": "bounds",
    "controls": [
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "n",
        "label": "Polygon sides",
        "type": "select",
        "options": [
          4,
          6,
          12,
          24,
          48,
          96,
          192
        ]
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Hexagon: lower and upper bounds for π?",
        "answers": [
          3,
          3.464101615
        ],
        "exactAnswers": [
          "3",
          "2√3"
        ]
      },
      {
        "id": "extra0",
        "label": "96 sides",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 96,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 4,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Square bounds: lower, upper?",
        "answers": [
          2.828427125,
          4
        ],
        "exactAnswers": [
          "2√2",
          "4"
        ]
      }
    ],
    "reason": "Inscribed perimeter is smaller; circumscribed perimeter is larger.",
    "wrong": "Any finite polygon has exactly the circle circumference.",
    "animation": null
  },
  {
    "id": "C06-S07",
    "title": "Arc Length and Sector Perimeter",
    "ref": "6.4, pp.125–126; Exercise 6.1 Q3–4",
    "phase": 1,
    "kind": "arc",
    "controls": [
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "theta",
        "label": "Sweep (degrees)",
        "type": "range",
        "min": 1,
        "max": 360,
        "step": 1
      },
      {
        "key": "pi",
        "label": "π convention",
        "type": "select",
        "options": [
          "exact",
          "22/7",
          "3.14"
        ]
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Arc length, sector perimeter in cm?",
        "answers": [
          11,
          25
        ]
      },
      {
        "id": "extra0",
        "label": "Full disc",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 360,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 14,
          "d": 5,
          "theta": 75,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "r=14 cm, sweep 75°, π≈22/7: arc length, perimeter?",
        "answers": [
          18.333333333333332,
          46.333333333333336
        ],
        "exactAnswers": [
          "55/3",
          "139/3"
        ]
      }
    ],
    "reason": "A sector boundary includes its arc and two radii, except a full disc.",
    "wrong": "Every sector has the full circumference.",
    "animation": null
  },
  {
    "id": "C06-S08",
    "title": "Athletics Track Stagger Simulator",
    "ref": "6.4, pp.126–127, Fig.6.11",
    "phase": 2,
    "kind": "track",
    "controls": [
      {
        "key": "n",
        "label": "Lane",
        "type": "range",
        "min": 1,
        "max": 8,
        "step": 1
      },
      {
        "key": "stagger",
        "label": "Compensated start",
        "type": "bool"
      },
      {
        "key": "speed",
        "label": "Runner speed (m/s)",
        "type": "range",
        "min": 2,
        "max": 12,
        "step": 1
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 2,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 2,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Adjacent lane stagger, metres (two decimals)?",
        "answers": [
          7.67
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 3,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Lane 3 relative to lane 1: stagger in metres (two decimals)?",
        "answers": [
          15.33
        ]
      }
    ],
    "reason": "Straight lengths cancel; only the curved lengths differ.",
    "wrong": "All lanes have the same lap length.",
    "animation": "progress"
  },
  {
    "id": "C06-S09",
    "title": "Composite Boundary Builder",
    "ref": "6.5, pp.129–130; Exercise 6.1 Q5",
    "phase": 1,
    "kind": "composite",
    "controls": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "options": [
          "stadium",
          "semicircle",
          "sector"
        ]
      },
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "theta",
        "label": "Sector sweep",
        "type": "range",
        "min": 90,
        "max": 270,
        "step": 90
      },
      {
        "key": "pi",
        "label": "π convention",
        "type": "select",
        "options": [
          "exact",
          "22/7",
          "3.14"
        ]
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 8,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "stadium",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 8,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "stadium",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Stadium perimeter in cm (use π).",
        "answers": [
          28.566370614359172
        ],
        "exactAnswers": [
          "16 + 4π"
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 8,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "semicircle",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Semicircle r=7 cm, π≈22/7: boundary?",
        "answers": [
          36
        ]
      }
    ],
    "reason": "Shared joins are internal, so count only exposed arcs and straight edges.",
    "wrong": "Add all component boundaries including joins.",
    "animation": null
  },
  {
    "id": "C06-S12",
    "title": "Rolling Wheel and Distance",
    "ref": "Exercise 6.1 Q6, p.130; end Q7,9",
    "phase": 1,
    "kind": "wheel",
    "controls": [
      {
        "key": "d",
        "label": "Diameter (cm)",
        "type": "range",
        "min": 10,
        "max": 100,
        "step": 1
      },
      {
        "key": "inverse",
        "label": "Find turns from distance",
        "type": "bool"
      },
      {
        "key": "n",
        "label": "Turns",
        "type": "range",
        "min": 0,
        "max": 1000,
        "step": 1
      },
      {
        "key": "t",
        "label": "Distance",
        "type": "range",
        "min": 0,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "unit",
        "label": "Distance unit",
        "type": "select",
        "options": [
          "m",
          "km"
        ]
      },
      {
        "key": "pi",
        "label": "π convention",
        "type": "select",
        "options": [
          "exact",
          "22/7",
          "3.14"
        ]
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 56,
          "theta": 90,
          "n": 100,
          "k": 1,
          "t": 10,
          "shape": "both",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": true,
          "unit": "km",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 56,
          "theta": 90,
          "n": 100,
          "k": 1,
          "t": 10,
          "shape": "both",
          "pi": "22/7",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": true,
          "unit": "km",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "10 km: total turns to two decimals?",
        "answers": [
          5681.818181818
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 60,
          "theta": 90,
          "n": 100,
          "k": 1,
          "t": 10,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "km",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "60 cm diameter, 100 turns, exact π: distance in metres?",
        "answers": [
          188.49555921538757
        ],
        "exactAnswers": [
          "60π"
        ]
      }
    ],
    "reason": "Convert units first; one turn travels one circumference.",
    "wrong": "Multiply kilometres by centimetres without converting.",
    "animation": "progress"
  },
  {
    "id": "C06-S14",
    "title": "Unit Square Area Tiling",
    "ref": "6.6, p.130",
    "phase": 1,
    "kind": "tiles",
    "controls": [
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Area in square units?",
        "answers": [
          24
        ]
      },
      {
        "id": "extra0",
        "label": "Partial tiles",
        "mode": "explore",
        "values": {
          "a": 2.5,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 3.5,
          "b": 2,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "3.5 by 2: area and perimeter?",
        "answers": [
          7,
          11
        ]
      }
    ],
    "reason": "Partial tiles count as fractions of a square unit.",
    "wrong": "Area counts boundary edges.",
    "animation": null
  },
  {
    "id": "C06-S15",
    "title": "Parallelogram Cut and Rearrange",
    "ref": "6.7, pp.130–131, Figs.6.17–6.19",
    "phase": 1,
    "kind": "parallelogram",
    "controls": [
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Perpendicular height",
        "type": "range",
        "min": 0.5,
        "max": 15,
        "step": 0.5
      },
      {
        "key": "t",
        "label": "Horizontal shear",
        "type": "range",
        "min": -12,
        "max": 12,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 8,
          "c": 5,
          "h": 3,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 12,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 8,
          "c": 5,
          "h": 3,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 12,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Area at shear 12?",
        "answers": [
          24
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 5,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 3,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Base 5, height 4, shear 3: area, slant side?",
        "answers": [
          20,
          5
        ]
      }
    ],
    "reason": "Rigid translations preserve area; use perpendicular height.",
    "wrong": "Use the slanted side as height.",
    "animation": "progress"
  },
  {
    "id": "C06-S16",
    "title": "Triangle Area Dissection",
    "ref": "6.8, pp.132–133, Figs.6.20–6.21",
    "phase": 1,
    "kind": "triangle",
    "controls": [
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Perpendicular height",
        "type": "range",
        "min": 0.5,
        "max": 15,
        "step": 0.5
      },
      {
        "key": "t",
        "label": "Apex x",
        "type": "range",
        "min": -10,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 10,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 12,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 10,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 12,
          "shape": "both",
          "pi": "exact",
          "progress": 1,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Area with apex outside the base?",
        "answers": [
          20
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 7,
          "c": 5,
          "h": 6,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 3,
          "shape": "both",
          "pi": "exact",
          "progress": 1,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Base 7, height 6: area?",
        "answers": [
          21
        ]
      }
    ],
    "reason": "Two congruent triangles complete a parallelogram of base b and height h.",
    "wrong": "The altitude must lie inside the triangle.",
    "animation": "progress"
  },
  {
    "id": "C06-S17",
    "title": "Median and Equal Area Explorer",
    "ref": "6.8, p.133; Exercise 6.2 Q6–7,9–11",
    "phase": 1,
    "kind": "median",
    "controls": [
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Perpendicular height",
        "type": "range",
        "min": 0.5,
        "max": 15,
        "step": 0.5
      },
      {
        "key": "t",
        "label": "Apex x",
        "type": "range",
        "min": -10,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "k",
        "label": "Divider fraction",
        "type": "range",
        "min": 0.05,
        "max": 0.95,
        "step": 0.05
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 12,
          "c": 5,
          "h": 5,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 0.5,
          "t": 5,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 12,
          "c": 5,
          "h": 5,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 0.5,
          "t": 5,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Median: left and right areas?",
        "answers": [
          15,
          15
        ]
      },
      {
        "id": "extra0",
        "label": "Median snap",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 12,
          "c": 5,
          "h": 5,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 0.5,
          "t": 5,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 9,
          "c": 5,
          "h": 8,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 0.5,
          "t": 5,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Base 9, height 8: median subareas?",
        "answers": [
          18,
          18
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 12,
          "c": 5,
          "h": 5,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 0.3333333333333333,
          "t": 5,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Base 12, height 5, divider 4 from left: subareas?",
        "answers": [
          10,
          20
        ]
      }
    ],
    "reason": "Equal bases and a common height give equal areas, not necessarily congruence.",
    "wrong": "Equal area proves congruence.",
    "animation": null
  },
  {
    "id": "C06-S20",
    "title": "Heron Triangle Area Lab",
    "ref": "6.8.1, pp.134–136; Exercise 6.2 Q3–4",
    "phase": 1,
    "kind": "heron",
    "controls": [
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "c",
        "label": "Third side",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Semiperimeter and area?",
        "answers": [
          6,
          6
        ]
      },
      {
        "id": "extra0",
        "label": "7–24–25",
        "mode": "explore",
        "values": {
          "a": 7,
          "b": 24,
          "c": 25,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 8,
          "b": 11,
          "c": 13,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Sides 8,11,13: semiperimeter, area?",
        "answers": [
          16,
          43.81780460041329
        ],
        "exactAnswers": [
          "16",
          "8√30"
        ]
      }
    ],
    "reason": "Check triangle inequalities, then take the square root of the Heron product.",
    "wrong": "Use the whole perimeter in Heron’s formula.",
    "animation": null
  },
  {
    "id": "C06-S21",
    "title": "Triangle Incircle and Circumcircle Area",
    "ref": "6.8.1, pp.136–137, Fig.6.26",
    "phase": 2,
    "kind": "centres",
    "controls": [
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "c",
        "label": "Third side",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Area, inradius, circumradius?",
        "answers": [
          6,
          1,
          2.5
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 6,
          "c": 6,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Equilateral side 6: area, inradius, circumradius?",
        "answers": [
          15.588457268119894,
          1.7320508075688772,
          3.4641016151377544
        ],
        "exactAnswers": [
          "9√3",
          "√3",
          "2√3"
        ]
      }
    ],
    "reason": "Area equals rs; the circumradius is distinct from the inradius.",
    "wrong": "The inradius always equals the circumradius.",
    "animation": null
  },
  {
    "id": "C06-S22",
    "title": "Flexible Quadrilateral Area Lab",
    "ref": "6.8.1, p.137, Fig.6.27",
    "phase": 3,
    "kind": "flex",
    "controls": [
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "theta",
        "label": "Included angle",
        "type": "range",
        "min": 1,
        "max": 179,
        "step": 1
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 30,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 30,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Area at 30°?",
        "answers": [
          4.5
        ]
      },
      {
        "id": "extra0",
        "label": "Square",
        "mode": "explore",
        "values": {
          "a": 3,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 4,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 30,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Side 4, angle 30°: area, perimeter?",
        "answers": [
          8,
          16
        ]
      }
    ],
    "reason": "Four fixed sides do not fix the perpendicular height.",
    "wrong": "Four fixed sides always determine area.",
    "animation": null
  },
  {
    "id": "C06-S23",
    "title": "Brahmagupta Cyclic Quadrilateral Lab",
    "ref": "6.8.1, pp.137–140",
    "phase": 2,
    "kind": "brahma",
    "controls": [
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "g1",
        "label": "First angular gap",
        "type": "range",
        "min": 10,
        "max": 170,
        "step": 1
      },
      {
        "key": "g2",
        "label": "Second angular gap",
        "type": "range",
        "min": 10,
        "max": 170,
        "step": 1
      },
      {
        "key": "g3",
        "label": "Third angular gap",
        "type": "range",
        "min": 10,
        "max": 170,
        "step": 1
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 2.5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 73.73979529168804,
          "g2": 106.26020470831196,
          "g3": 73.73979529168804
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 2.5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 73.73979529168804,
          "g2": 106.26020470831196,
          "g3": 73.73979529168804
        },
        "question": "Rectangle 3 × 4: semiperimeter and area?",
        "answers": [
          7,
          12
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 3.5355339059327373,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Cyclic square side 5: area?",
        "answers": [
          25
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 20.810153771656758,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 147.92011338790067,
          "g2": 77.31961650818022,
          "g3": 57.44065359573896
        },
        "question": "Cyclic isosceles trapezium bases 40,20 and legs 26: area?",
        "answers": [
          720
        ]
      }
    ],
    "reason": "Brahmagupta applies to a cyclic quadrilateral, not any four sides.",
    "wrong": "Every quadrilateral with four given sides has this area.",
    "animation": null
  },
  {
    "id": "C06-S25",
    "title": "Baudhayana Squaring a Rectangle",
    "ref": "6.9, pp.140–142, Fig.6.30",
    "phase": 3,
    "kind": "squaring",
    "controls": [
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "step",
        "label": "Construction step",
        "type": "range",
        "min": 0,
        "max": 3,
        "step": 1
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 9,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 9,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 3,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Equivalent square side and area?",
        "answers": [
          6,
          36
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 8,
          "b": 2,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 3,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Rectangle 8 by 2: square side?",
        "answers": [
          4
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 3,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Triangle area 18: square side?",
        "answers": [
          4.242640687119285
        ],
        "exactAnswers": [
          "√18"
        ]
      }
    ],
    "reason": "The difference of squared half-sum and half-difference is ab.",
    "wrong": "Use the arithmetic mean as the square side.",
    "animation": "step"
  },
  {
    "id": "C06-S26",
    "title": "Trapezium and Kite Area Workshop",
    "ref": "Exercise 6.2 Q2,5; end Q11–14, pp.142,150",
    "phase": 1,
    "kind": "trapezium",
    "controls": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "options": [
          "trapezium",
          "kite"
        ]
      },
      {
        "key": "a",
        "label": "Base 1 / diagonal 1",
        "type": "range",
        "min": 0.5,
        "max": 40,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base 2 / diagonal 2",
        "type": "range",
        "min": 0.5,
        "max": 40,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Perpendicular height",
        "type": "range",
        "min": 0.5,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 40,
          "b": 20,
          "c": 5,
          "h": 24,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "trapezium",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 40,
          "b": 20,
          "c": 5,
          "h": 24,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "trapezium",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Trapezium 40,20 and height 24: area?",
        "answers": [
          720
        ]
      },
      {
        "id": "extra0",
        "label": "Kite",
        "mode": "explore",
        "values": {
          "a": 8,
          "b": 12,
          "c": 5,
          "h": 24,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "kite",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 11.313708498984761,
          "b": 22.627416997969522,
          "c": 5,
          "h": 24,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "kite",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Rhombus area 128, diagonal ratio 2:1: shorter, longer?",
        "answers": [
          11.313708498984761,
          22.627416997969522
        ],
        "exactAnswers": [
          "8√2",
          "16√2"
        ]
      }
    ],
    "reason": "Average the parallel bases and multiply by height, or halve the product of perpendicular diagonals.",
    "wrong": "Multiply slanted sides instead of perpendicular dimensions.",
    "animation": null
  },
  {
    "id": "C06-S28",
    "title": "Shape Scaling and Tiling",
    "ref": "6.10, p.144; end Q15, pp.150–151",
    "phase": 2,
    "kind": "tilescale",
    "controls": [
      {
        "key": "shape",
        "label": "Shape",
        "type": "select",
        "options": [
          "triangle",
          "rectangle"
        ]
      },
      {
        "key": "a",
        "label": "Length / side",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Base / width",
        "type": "range",
        "min": 0.5,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "k",
        "label": "Scale factor",
        "type": "range",
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "construction",
        "label": "Show construction",
        "type": "bool"
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 4,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "triangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 4,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 2,
          "t": 0,
          "shape": "triangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Scale 2: number of congruent copies?",
        "answers": [
          4
        ]
      },
      {
        "id": "extra0",
        "label": "Noninteger scale",
        "mode": "explore",
        "values": {
          "a": 4,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1.5,
          "t": 0,
          "shape": "triangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 4,
          "b": 3,
          "c": 5,
          "h": 4,
          "r": 5,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 3,
          "t": 0,
          "shape": "triangle",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Original triangle area 6, scale 3: area?",
        "answers": [
          54
        ]
      }
    ],
    "reason": "Area scales with the square of the linear scale factor.",
    "wrong": "Area scales by k rather than k².",
    "animation": null
  },
  {
    "id": "C06-S29",
    "title": "Circle Area Polygon Limit",
    "ref": "6.10, pp.144–146, Fig.6.36",
    "phase": 2,
    "kind": "polygon",
    "controls": [
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "n",
        "label": "Sides",
        "type": "range",
        "min": 3,
        "max": 256,
        "step": 1
      },
      {
        "key": "shape",
        "label": "Polygon display",
        "type": "select",
        "options": [
          "both",
          "inscribed",
          "circumscribed"
        ]
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 4,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 4,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Square area bounds for unit circle?",
        "answers": [
          2,
          4
        ]
      },
      {
        "id": "extra0",
        "label": "128 sides",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 1,
          "d": 5,
          "theta": 90,
          "n": 128,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 2,
          "d": 5,
          "theta": 90,
          "n": 4,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "r=2: limiting circle area?",
        "answers": [
          12.566370614359172
        ],
        "exactAnswers": [
          "4π"
        ]
      }
    ],
    "reason": "Both polygon area bounds approach the circle area, but finite polygons differ.",
    "wrong": "A finite polygon is exactly a circle.",
    "animation": null
  },
  {
    "id": "C06-S30",
    "title": "Circle Slice Rearrangement",
    "ref": "6.10, p.146, Fig.6.37",
    "phase": 1,
    "kind": "slices",
    "controls": [
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "n",
        "label": "Even slice count",
        "type": "range",
        "min": 4,
        "max": 128,
        "step": 2
      },
      {
        "key": "progress",
        "label": "Progress",
        "type": "range",
        "min": 0,
        "max": 1,
        "step": 0.01
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 8,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 8,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 1,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Conserved area (use π)?",
        "answers": [
          153.93804002589985
        ],
        "exactAnswers": [
          "49π"
        ]
      },
      {
        "id": "extra0",
        "label": "64 slices",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 90,
          "n": 64,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 3,
          "d": 5,
          "theta": 90,
          "n": 8,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 1,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Radius 3: limiting base and area?",
        "answers": [
          9.42477796076938,
          28.274333882308138
        ],
        "exactAnswers": [
          "3π",
          "9π"
        ]
      }
    ],
    "reason": "Rearrangement preserves sectors; the limiting base is half the circumference.",
    "wrong": "Finite sectors form a perfect rectangle.",
    "animation": "progress"
  },
  {
    "id": "C06-S31",
    "title": "Circle Sector and Segment Studio",
    "ref": "6.10.1, pp.146–148; Exercise 6.3 Q1–5,7",
    "phase": 1,
    "kind": "segment",
    "controls": [
      {
        "key": "r",
        "label": "Radius",
        "type": "range",
        "min": 1,
        "max": 30,
        "step": 0.5
      },
      {
        "key": "theta",
        "label": "Minor angle",
        "type": "range",
        "min": 0,
        "max": 180,
        "step": 1
      },
      {
        "key": "shape",
        "label": "Region",
        "type": "select",
        "options": [
          "segment",
          "sector",
          "major"
        ]
      }
    ],
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 10,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        }
      },
      {
        "id": "guided",
        "label": "Guided",
        "mode": "guided",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 10,
          "d": 5,
          "theta": 90,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "Minor sector and minor segment?",
        "answers": [
          78.53981633974483,
          28.53981633974483
        ],
        "exactAnswers": [
          "25π",
          "25π − 50"
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "a": 6,
          "b": 4,
          "c": 5,
          "h": 4,
          "r": 7,
          "d": 5,
          "theta": 60,
          "n": 6,
          "k": 1,
          "t": 0,
          "shape": "both",
          "pi": "exact",
          "progress": 0,
          "step": 0,
          "construction": true,
          "round": false,
          "inverse": false,
          "unit": "m",
          "stagger": true,
          "speed": 8,
          "g1": 90,
          "g2": 90,
          "g3": 90
        },
        "question": "r=7, angle 60°: sector, minor segment?",
        "answers": [
          25.656340004316643,
          4.438717611597896
        ],
        "exactAnswers": [
          "49π/6",
          "49(π/6 − √3/4)"
        ]
      }
    ],
    "reason": "Subtract the triangle from the minor sector; major segment is the disc complement.",
    "wrong": "Subtract the triangle from every reflex sector.",
    "animation": null
  }
];
export function initial(sim,id='explore'){const p=sim.presets.find(p=>p.id===id)||sim.presets[0];return {preset:p.id,values:{...p.values}};}
export function visibleControls(sim,v){return sim.controls.filter(c=>{if(sim.kind==='walk'&&c.key==='b')return v.shape==='rectangle';if(sim.kind==='composite')return ['a','b'].includes(c.key)?v.shape==='stadium':c.key==='r'?v.shape!=='stadium':c.key==='theta'?v.shape==='sector':true;if(sim.kind==='wheel')return c.key==='n'?!v.inverse:['t','unit'].includes(c.key)?v.inverse:true;if(sim.kind==='trapezium'&&c.key==='h')return v.shape!=='kite';return true;});}
export function patchValues(sim,v,patch){try{const next={...v};for(const [key,value] of Object.entries(patch)){const c=sim.controls.find(c=>c.key===key);if(!c)throw Error('Unsupported control');if(c.type==='range'&&(!Number.isFinite(value)||value<c.min||value>c.max))throw Error('Value outside control range');if(c.type==='select'&&!c.options.includes(value))throw Error('Invalid choice');if(c.type==='bool'&&typeof value!=='boolean')throw Error('Invalid toggle');next[key]=value;}solve(sim.kind,next);return {values:next};}catch(e){return {error:e.message};}}
