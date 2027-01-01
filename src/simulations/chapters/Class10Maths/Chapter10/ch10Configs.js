export const CR_SIMS = [
  {
    "id": "CR-01",
    "num": 1,
    "title": "Circle Anatomy Explorer",
    "reference": "10.1, p. 144.",
    "idea": "Identify centre, radius, diameter, chord, arc, sector and segment.",
    "priority": "P2",
    "equation": "Diameter = 2r",
    "steps": [
      "Locate O and the boundary points.",
      "A chord joins two boundary points.",
      "A diameter is a chord through O."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "Radius 5",
        "kind": "anatomy",
        "values": {
          "r": 5,
          "a": 40,
          "b": 180
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "anatomy",
        "values": {
          "r": 5,
          "a": 35,
          "b": 145,
          "cx": 0,
          "cy": 0
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          },
          {
            "key": "b",
            "label": "Point B angle",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          },
          {
            "key": "cx",
            "label": "Centre x",
            "min": -4,
            "max": 4,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "cy",
            "label": "Centre y",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "Identify features",
        "kind": "anatomy",
        "values": {
          "r": 7,
          "a": 35,
          "b": 145
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "diam"
        ],
        "quiz": [
          {
            "prompt": "Every chord is a diameter?",
            "options": [
              "Yes",
              "No"
            ],
            "correct": 1
          },
          {
            "prompt": "O is the…",
            "options": [
              "Centre",
              "Arc"
            ],
            "correct": 0
          },
          {
            "prompt": "OA is a…",
            "options": [
              "Radius",
              "Chord"
            ],
            "correct": 0
          },
          {
            "prompt": "AB straight is a…",
            "options": [
              "Chord",
              "Sector"
            ],
            "correct": 0
          },
          {
            "prompt": "Curved AB is an…",
            "options": [
              "Arc",
              "Diameter"
            ],
            "correct": 0
          },
          {
            "prompt": "Two radii and arc enclose a…",
            "options": [
              "Segment",
              "Sector"
            ],
            "correct": 1
          },
          {
            "prompt": "A chord and its arc enclose a…",
            "options": [
              "Segment",
              "Sector"
            ],
            "correct": 0
          }
        ],
        "prompt": ""
      }
    ],
    "features": [
      "Radius",
      "Diameter",
      "Chord",
      "Arc",
      "Sector",
      "Segment"
    ],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      },
      {
        "key": "b",
        "label": "Point B angle",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      },
      {
        "key": "cx",
        "label": "Centre x",
        "min": -4,
        "max": 4,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "cy",
        "label": "Centre y",
        "min": -3,
        "max": 3,
        "step": 0.5,
        "unit": "cm"
      }
    ]
  },
  {
    "id": "CR-02",
    "num": 2,
    "title": "Line and Circle Intersection Lab",
    "reference": "10.1, p. 144, Fig. 10.1; Ex. 10.1 Q2.",
    "idea": "Classify a line by its number of common points with a circle.",
    "priority": "P1",
    "equation": "Compare perpendicular distance d with r",
    "steps": [
      "Move the line by its normal offset.",
      "Count distinct intersections.",
      "One point means tangent."
    ],
    "presets": [
      {
        "id": "secant",
        "label": "d = 3",
        "kind": "line",
        "values": {
          "r": 5,
          "s": 3,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "tangent",
        "label": "d = 5",
        "kind": "line",
        "values": {
          "r": 5,
          "s": 5,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "outside",
        "label": "d = 7",
        "kind": "line",
        "values": {
          "r": 5,
          "s": 7,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "line",
        "values": {
          "r": 5,
          "s": 3,
          "a": 30
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "s",
            "label": "Signed offset",
            "min": -15,
            "max": 15,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "c4",
        "label": "Challenge d=4",
        "kind": "line",
        "values": {
          "r": 6,
          "s": 4,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "count"
        ],
        "quiz": [
          {
            "prompt": "Classify the infinite line",
            "options": [
              "Secant",
              "Tangent",
              "Non-intersecting"
            ],
            "correct": 0
          }
        ],
        "prompt": "Use the stated radius and distance, then classify the construction."
      },
      {
        "id": "c6",
        "label": "Challenge d=6",
        "kind": "line",
        "values": {
          "r": 6,
          "s": 6,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "count"
        ],
        "quiz": [
          {
            "prompt": "Classify the infinite line",
            "options": [
              "Secant",
              "Tangent",
              "Non-intersecting"
            ],
            "correct": 1
          }
        ],
        "prompt": "Use the stated radius and distance, then classify the construction."
      },
      {
        "id": "c8",
        "label": "Challenge d=8",
        "kind": "line",
        "values": {
          "r": 6,
          "s": 8,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "count"
        ],
        "quiz": [
          {
            "prompt": "Classify the infinite line",
            "options": [
              "Secant",
              "Tangent",
              "Non-intersecting"
            ],
            "correct": 2
          }
        ],
        "prompt": "Use the stated radius and distance, then classify the construction."
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "s",
        "label": "Signed offset",
        "min": -15,
        "max": 15,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-03",
    "num": 3,
    "title": "Rotating Secant to Tangent",
    "reference": "10.2, p. 145, Activity 1, Fig. 10.3(i).",
    "idea": "Discover the unique tangent at a fixed boundary point.",
    "priority": "P1",
    "equation": "Unique tangent at P",
    "steps": [
      "Rotate the secant through P.",
      "Q approaches P as the chord shrinks.",
      "At a right angle to OP only P remains."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "Rotate to tangent",
        "kind": "rotate",
        "values": {
          "r": 5,
          "a": 0,
          "b": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "rotate",
        "values": {
          "r": 5,
          "a": 0,
          "b": 45
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          },
          {
            "key": "b",
            "label": "Relative angle",
            "min": 0,
            "max": 180,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "At (0,4)",
        "kind": "rotate",
        "values": {
          "r": 4,
          "a": 90,
          "b": 90
        },
        "mode": "challenge",
        "controls": [],
        "ask": [],
        "quiz": [
          {
            "prompt": "Which direction is tangent?",
            "options": [
              "Vertical",
              "Horizontal"
            ],
            "correct": 1
          },
          {
            "prompt": "Why?",
            "options": [
              "Perpendicular to radius",
              "Parallel to radius"
            ],
            "correct": 0
          }
        ],
        "prompt": "",
        "given": [
          "O = (0, 0)",
          "P = (0, 4)",
          "r = 4 cm"
        ]
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      },
      {
        "key": "b",
        "label": "Relative angle",
        "min": 0,
        "max": 180,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-04",
    "num": 4,
    "title": "Parallel Tangents Playground",
    "reference": "10.2, p. 146, Activity 2; Ex. 10.1 Q4; Ex. 10.2 Q4.",
    "idea": "Find the two parallel tangents and explain shrinking chords.",
    "priority": "P1",
    "equation": "Chord = 2√(r² − s²)",
    "steps": [
      "Slide the line across the circle.",
      "Find contact at both signed offsets.",
      "The two tangents are parallel."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "Chord at s=3",
        "kind": "parallel",
        "values": {
          "r": 5,
          "s": 3,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "left",
        "label": "s = −r",
        "kind": "parallel",
        "values": {
          "r": 5,
          "s": -5,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "right",
        "label": "s = +r",
        "kind": "parallel",
        "values": {
          "r": 5,
          "s": 5,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "parallel",
        "values": {
          "r": 5,
          "s": 0,
          "a": 45
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "s",
            "label": "Signed offset",
            "min": -15,
            "max": 15,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "Radius 4",
        "kind": "parallel",
        "values": {
          "r": 4,
          "s": 1,
          "a": 0
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "separation"
        ],
        "quiz": [
          {
            "prompt": "Where are the two parallel tangents?",
            "options": [
              "s=0 only",
              "s=±r",
              "|s|>r"
            ],
            "correct": 1
          }
        ],
        "prompt": ""
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "s",
        "label": "Signed offset",
        "min": -15,
        "max": 15,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-05",
    "num": 5,
    "title": "Rolling Wheel and Pulley Simulator",
    "reference": "10.1–10.2, pp. 145–146, Figs. 10.2, 10.4.",
    "idea": "Recognise tangency in idealised everyday objects.",
    "priority": "P2",
    "equation": "Contact radius ⟂ straight tangent",
    "steps": [
      "Observe the moving point of contact.",
      "The contact radius is perpendicular to ground.",
      "Straight rope branches are tangents."
    ],
    "presets": [
      {
        "id": "wheel",
        "label": "Rolling wheel",
        "kind": "wheel",
        "values": {
          "r": 3,
          "travel": 0
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "travel",
            "label": "Travel",
            "min": 0,
            "max": 18,
            "step": 0.1,
            "unit": "unit"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "pulley",
        "label": "Pulley",
        "kind": "pulley",
        "values": {
          "r": 4,
          "travel": 0
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "travel",
            "label": "Rope travel",
            "min": 0,
            "max": 18,
            "step": 0.1,
            "unit": "unit"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "Rope separation",
        "kind": "pulley",
        "values": {
          "r": 4,
          "travel": 0
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "height"
        ],
        "quiz": [
          {
            "prompt": "Which part is tangent?",
            "options": [
              "Curved rim",
              "Straight rope branches"
            ],
            "correct": 1
          }
        ],
        "prompt": ""
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "travel",
        "label": "Travel",
        "min": 0,
        "max": 18,
        "step": 0.1,
        "unit": "unit"
      }
    ]
  },
  {
    "id": "CR-06",
    "num": 6,
    "title": "Radius–Tangent Perpendicularity Lab",
    "reference": "10.2, pp. 146–147, Theorem 10.1; Ex. 10.2 Q5.",
    "idea": "Understand and prove perpendicularity of tangent and contact radius.",
    "priority": "P1",
    "equation": "Theorem 10.1: OP ⟂ tangent",
    "steps": [
      "Q other than P lies outside the circle.",
      "OQ > OP, so OP is the shortest distance.",
      "Shortest distance to a line is perpendicular."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "5–12–13",
        "kind": "normal",
        "values": {
          "r": 5,
          "s": 12
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Move Q",
        "kind": "normal",
        "values": {
          "r": 5,
          "s": 7
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "s",
            "label": "Signed offset",
            "min": -15,
            "max": 15,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "6–8–10",
        "kind": "normal",
        "values": {
          "r": 6,
          "s": 8
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "distance",
          "angle"
        ],
        "quiz": [],
        "prompt": "OP=6 cm, PQ=8 cm. Find OQ and ∠OPQ. Prove perpendicularity independently of the numerical example.",
        "proof": {
          "cards": [
            "Every other point Q of the tangent lies outside the circle.",
            "OP is shorter than OQ for every Q ≠ P.",
            "The shortest segment to a line is perpendicular.",
            "Therefore OP is perpendicular to the tangent.",
            "All chords have the same length."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3
            ]
          ]
        }
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "s",
        "label": "Signed offset",
        "min": -15,
        "max": 15,
        "step": 0.5,
        "unit": "cm"
      }
    ]
  },
  {
    "id": "CR-07",
    "num": 7,
    "title": "Number of Tangents from a Point",
    "reference": "10.3, p. 148, Activity 3, Fig. 10.6; Ex. 10.1 Q1.",
    "idea": "Distinguish tangent counts from internal, boundary and external points.",
    "priority": "P1",
    "equation": "Inside: 0 · on: 1 · outside: 2",
    "steps": [
      "Locate P relative to the circle.",
      "Construct only valid tangents.",
      "The circle has infinitely many tangents overall."
    ],
    "presets": [
      {
        "id": "inside",
        "label": "Inside",
        "kind": "count",
        "values": {
          "r": 5,
          "d": 3,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "boundary",
        "label": "On circle",
        "kind": "count",
        "values": {
          "r": 5,
          "d": 5,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "outside",
        "label": "Outside",
        "kind": "count",
        "values": {
          "r": 5,
          "d": 13,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Move P",
        "kind": "count",
        "values": {
          "r": 5,
          "d": 9,
          "a": 0
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "d",
            "label": "Centre distance",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "c4",
        "label": "Inside challenge",
        "kind": "count",
        "values": {
          "r": 8,
          "d": 4,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "count"
        ],
        "quiz": [],
        "prompt": "Use the stated radius and distance, then classify the construction."
      },
      {
        "id": "c8",
        "label": "On challenge",
        "kind": "count",
        "values": {
          "r": 8,
          "d": 8,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "count"
        ],
        "quiz": [],
        "prompt": "Use the stated radius and distance, then classify the construction."
      },
      {
        "id": "c10",
        "label": "Outside challenge",
        "kind": "count",
        "values": {
          "r": 8,
          "d": 10,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "count"
        ],
        "quiz": [],
        "prompt": "Use the stated radius and distance, then classify the construction."
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "d",
        "label": "Centre distance",
        "min": 0,
        "max": 24,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-08",
    "num": 8,
    "title": "Equal Tangent Lengths Explorer",
    "reference": "10.3, pp. 148–149, Theorem 10.2, Fig. 10.7.",
    "idea": "Prove that tangent segments from an external point are equal.",
    "priority": "P1",
    "equation": "Theorem 10.2: PQ = PR",
    "steps": [
      "Draw the contact radii and common OP.",
      "The two right triangles share a hypotenuse.",
      "RHS and CPCT establish equality."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "5–12–13",
        "kind": "equal",
        "values": {
          "r": 5,
          "d": 13,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Move external P",
        "kind": "equal",
        "values": {
          "r": 5,
          "d": 13,
          "a": 0
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "d",
            "label": "Centre distance",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "6–8–10",
        "kind": "equal",
        "values": {
          "r": 6,
          "d": 10,
          "a": 0
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "L",
          "L2"
        ],
        "quiz": [],
        "prompt": "",
        "proof": {
          "cards": [
            "OQ = OR (radii).",
            "OP is common to both triangles.",
            "OQP and ORP are right triangles by Theorem 10.1.",
            "The triangles are congruent by RHS.",
            "PQ = PR by CPCT.",
            "The two tangent lines have finite equal lengths."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3,
              4
            ],
            [
              0,
              2,
              1,
              3,
              4
            ],
            [
              1,
              0,
              2,
              3,
              4
            ],
            [
              1,
              2,
              0,
              3,
              4
            ],
            [
              2,
              0,
              1,
              3,
              4
            ],
            [
              2,
              1,
              0,
              3,
              4
            ]
          ]
        }
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "d",
        "label": "Centre distance",
        "min": 0,
        "max": 24,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-09",
    "num": 9,
    "title": "Tangent Length Calculator",
    "reference": "10.2–10.3, pp. 147–149; Ex. 10.1 Q3; Ex. 10.2 Q1, Q6.",
    "idea": "Find tangent length, radius or centre distance using Pythagoras.",
    "priority": "P1",
    "equation": "OP² = OQ² + PQ²",
    "steps": [
      "Identify OP as hypotenuse.",
      "Use the known quantities in Pythagoras.",
      "Check the positive square root."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "√119",
        "kind": "length",
        "values": {
          "r": 5,
          "d": 12,
          "unknown": "length"
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "length",
        "label": "Find tangent",
        "kind": "length",
        "values": {
          "r": 5,
          "d": 13,
          "unknown": "length"
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "d",
            "label": "Centre distance",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "radius",
        "label": "Find radius",
        "kind": "length",
        "values": {
          "d": 25,
          "L": 24,
          "unknown": "radius"
        },
        "mode": "explore",
        "controls": [
          {
            "key": "d",
            "label": "OP",
            "min": 1,
            "max": 30,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "L",
            "label": "Tangent length",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "distance",
        "label": "Find OP",
        "kind": "length",
        "values": {
          "r": 3,
          "L": 4,
          "unknown": "distance"
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "L",
            "label": "Tangent length",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "OP 25, PQ 24",
        "kind": "length",
        "values": {
          "d": 25,
          "L": 24,
          "unknown": "radius"
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "r"
        ],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge2",
        "label": "OP 5, PQ 4",
        "kind": "length",
        "values": {
          "d": 5,
          "L": 4,
          "unknown": "radius"
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "r"
        ],
        "quiz": [],
        "prompt": ""
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "d",
        "label": "Centre distance",
        "min": 0,
        "max": 24,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "L",
        "label": "Tangent length",
        "min": 0.5,
        "max": 20,
        "step": 0.5,
        "unit": "cm"
      }
    ]
  },
  {
    "id": "CR-10",
    "num": 10,
    "title": "Tangent Angle and Bisector Lab",
    "reference": "10.3, pp. 149–150, Example 2; Ex. 10.2 Q2–3, Q10.",
    "idea": "Connect central angle, tangent angle, and angle bisector.",
    "priority": "P1",
    "equation": "Central angle + tangent angle = 180°",
    "steps": [
      "Locate both right angles.",
      "Use the quadrilateral angle sum.",
      "OT bisects the tangent angle by RHS."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "Central 110°",
        "kind": "angles",
        "values": {
          "r": 5,
          "b": 110,
          "a": 0
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Change angle",
        "kind": "angles",
        "values": {
          "r": 5,
          "b": 100,
          "a": 0
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "b",
            "label": "Central angle",
            "min": 10,
            "max": 160,
            "step": 1,
            "unit": "°"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "Tangent angle 80°",
        "kind": "angles",
        "values": {
          "r": 5,
          "b": 100,
          "a": 0
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "centralHalf"
        ],
        "quiz": [
          {
            "prompt": "Why does OP bisect ∠AOB?",
            "options": [
              "RHS congruence of OAP and OBP",
              "The angle is always 90°"
            ],
            "correct": 0
          }
        ],
        "prompt": "Tangents PA and PB meet at 80°. Find ∠POA.",
        "given": [
          "Radius 5 cm",
          "Tangent angle 80°"
        ]
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "b",
        "label": "Central angle",
        "min": 10,
        "max": 160,
        "step": 1,
        "unit": "°"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-11",
    "num": 11,
    "title": "Concentric Circles and Chord Simulator",
    "reference": "10.3, pp. 149–150, Example 1; Ex. 10.2 Q7.",
    "idea": "Explain why a chord of an outer circle touching the inner circle is bisected.",
    "priority": "P1",
    "equation": "AB = 2√(R² − r²)",
    "steps": [
      "Touch the inner circle at P.",
      "OP is perpendicular to chord AB.",
      "The perpendicular bisects the chord."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "5 and 3",
        "kind": "concentric",
        "values": {
          "R": 5,
          "r": 3,
          "a": 90
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "concentric",
        "values": {
          "R": 7,
          "r": 3,
          "a": 45
        },
        "mode": "explore",
        "controls": [
          {
            "key": "R",
            "label": "Outer radius",
            "min": 2,
            "max": 15,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Orientation",
            "min": 0,
            "max": 360,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "13 and 5",
        "kind": "concentric",
        "values": {
          "R": 13,
          "r": 5,
          "a": 90
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "chord"
        ],
        "quiz": [
          {
            "prompt": "Why AP=PB?",
            "options": [
              "Perpendicular from centre bisects chord",
              "Any tangent bisects every chord"
            ],
            "correct": 0
          }
        ],
        "prompt": ""
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "R",
        "label": "Outer radius",
        "min": 2,
        "max": 15,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Orientation",
        "min": 0,
        "max": 360,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-12",
    "num": 12,
    "title": "Chord and Intersecting Tangents Lab",
    "reference": "10.3, pp. 150–151, Example 3.",
    "idea": "Calculate tangent lengths using a chord and triangle similarity.",
    "priority": "P2",
    "equation": "TP = r × (PQ/2) / OR",
    "steps": [
      "Halve chord PQ.",
      "Use Pythagoras in PRO.",
      "Use AA similarity of TRP and PRO."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "r=5, chord=8",
        "kind": "chord",
        "values": {
          "r": 5,
          "c": 8
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "chord",
        "values": {
          "r": 5,
          "c": 6
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "c",
            "label": "Chord length",
            "min": 0.5,
            "max": 19.5,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "r=10, chord=12",
        "kind": "chord",
        "values": {
          "r": 10,
          "c": 12
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "OR",
          "L"
        ],
        "quiz": [
          {
            "prompt": "Which ratio follows from similarity?",
            "options": [
              "TP/OP = PR/OR",
              "TP=OR always"
            ],
            "correct": 0
          }
        ],
        "prompt": ""
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "c",
        "label": "Chord length",
        "min": 0.5,
        "max": 19.5,
        "step": 0.5,
        "unit": "cm"
      }
    ]
  },
  {
    "id": "CR-13",
    "num": 13,
    "title": "Circumscribed Triangle Constructor",
    "reference": "10.3, p. 152, Ex. 10.2 Q12.",
    "idea": "Use equal tangent segments and right triangles to recover triangle sides.",
    "priority": "P1",
    "equation": "x = r²(u+v)/(uv−r²)",
    "steps": [
      "Match equal tangent segments at each vertex.",
      "Use s=x+u+v and area=rs.",
      "Heron gives x; add segments for sides."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "4 / 8 / 6",
        "kind": "triangle",
        "values": {
          "r": 4,
          "u": 8,
          "w": 6
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Explore",
        "kind": "triangle",
        "values": {
          "r": 3,
          "u": 6,
          "w": 5
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "u",
            "label": "BD",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "w",
            "label": "DC",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "unit": "cm"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "2 / 4 / 3",
        "kind": "triangle",
        "values": {
          "r": 2,
          "u": 4,
          "w": 3
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "x",
          "AB",
          "AC"
        ],
        "quiz": [],
        "prompt": ""
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "u",
        "label": "BD",
        "min": 1,
        "max": 15,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "w",
        "label": "DC",
        "min": 1,
        "max": 15,
        "step": 0.5,
        "unit": "cm"
      }
    ]
  },
  {
    "id": "CR-14",
    "num": 14,
    "title": "Circumscribed Quadrilateral Explorer",
    "reference": "10.3, p. 152, Ex. 10.2 Q8, Q13.",
    "idea": "Prove equal sums of opposite sides and supplementary opposite central angles.",
    "priority": "P1",
    "equation": "AB + CD = AD + BC",
    "steps": [
      "Match tangent lengths at each vertex.",
      "Both opposite side sums include all four lengths.",
      "Opposite central angles add to 180°."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "Square",
        "kind": "quad",
        "values": {
          "r": 3,
          "a": 0,
          "b": 90
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "explore",
        "label": "Change shape",
        "kind": "quad",
        "values": {
          "r": 3,
          "a": 20,
          "b": 65
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "a",
            "label": "Fourth normal offset",
            "min": -60,
            "max": 60,
            "step": 1,
            "unit": "°"
          },
          {
            "key": "b",
            "label": "Second normal",
            "min": 30,
            "max": 150,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challenge",
        "label": "Missing side",
        "kind": "quadMissing",
        "values": {
          "r": 3,
          "a": 20,
          "b": 65
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "missing"
        ],
        "quiz": [],
        "prompt": "A circumscribed quadrilateral has AB=8, BC=7, CD=5 cm. Find AD.",
        "proof": {
          "cards": [
            "Tangents from each vertex have equal lengths a,b,c,d respectively.",
            "AB=a+b, BC=b+c, CD=c+d, DA=d+a.",
            "AB+CD and AD+BC both equal a+b+c+d.",
            "Hence opposite side sums are equal.",
            "Equal sums alone prove any quadrilateral has an incircle."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3
            ]
          ]
        },
        "given": [
          "AB = 8 cm",
          "BC = 7 cm",
          "CD = 5 cm"
        ]
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "a",
        "label": "Fourth normal offset",
        "min": -60,
        "max": 60,
        "step": 1,
        "unit": "°"
      },
      {
        "key": "b",
        "label": "Second normal",
        "min": 30,
        "max": 150,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-15",
    "num": 15,
    "title": "Three Tangents and Rhombus Proof Lab",
    "reference": "10.3, p. 152, Ex. 10.2 Q9, Q11.",
    "idea": "Apply tangent angle bisectors to three tangent lines and circumscribed parallelograms.",
    "priority": "P2",
    "equation": "Angle bisectors and equal side sums",
    "steps": [
      "Adjacent interior angles are supplementary.",
      "Bisect them to obtain a right angle.",
      "A circumscribed parallelogram is a rhombus."
    ],
    "presets": [
      {
        "id": "three",
        "label": "Three tangents",
        "kind": "three",
        "values": {
          "r": 3,
          "b": 60
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "b",
            "label": "Third normal",
            "min": 20,
            "max": 160,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "rhombus",
        "label": "Rhombus",
        "kind": "rhombus",
        "values": {
          "r": 3,
          "b": 65
        },
        "mode": "explore",
        "controls": [
          {
            "key": "r",
            "label": "Radius",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "unit": "cm"
          },
          {
            "key": "b",
            "label": "Normal gap",
            "min": 30,
            "max": 150,
            "step": 1,
            "unit": "°"
          }
        ],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challengeA",
        "label": "Prove right angle",
        "kind": "three",
        "values": {
          "r": 3,
          "b": 60
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "angle"
        ],
        "quiz": [],
        "prompt": "",
        "proof": {
          "cards": [
            "The third tangent cuts two parallel tangents.",
            "The interior angles at A and B are supplementary.",
            "OA and OB bisect these interior angles by equal right triangles.",
            "Half their sum is 90°, so ∠AOB=90°.",
            "Every third tangent is perpendicular to the parallel pair."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3
            ],
            [
              0,
              2,
              1,
              3
            ]
          ]
        }
      },
      {
        "id": "challengeB",
        "label": "Side 9 cm",
        "kind": "rhombus",
        "values": {
          "r": 4.5,
          "b": 90
        },
        "mode": "challenge",
        "controls": [],
        "ask": [
          "side"
        ],
        "quiz": [],
        "prompt": "",
        "proof": {
          "cards": [
            "Opposite sides of a parallelogram are equal.",
            "A circumscribed quadrilateral has equal opposite side sums.",
            "2AB=2AD, so AB=AD.",
            "All four sides are equal, giving a rhombus.",
            "All its angles must be right angles."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              0,
              2,
              3
            ]
          ]
        },
        "given": [
          "AB = 9 cm"
        ]
      }
    ],
    "features": [],
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "unit": "cm"
      },
      {
        "key": "b",
        "label": "Third normal",
        "min": 20,
        "max": 160,
        "step": 1,
        "unit": "°"
      }
    ]
  },
  {
    "id": "CR-16",
    "num": 16,
    "title": "Circle Geometry Proof Builder",
    "reference": "10.1–10.4, pp. 144–153; Ex. 10.1–10.2.",
    "idea": "Select valid theorem statements and assemble logical proofs independently.",
    "priority": "P1",
    "equation": "Given → theorem → conclusion",
    "steps": [
      "Identify the given diameter or tangent.",
      "Choose the theorem and arrange reasons.",
      "A numerical example does not prove a theorem."
    ],
    "presets": [
      {
        "id": "worked",
        "label": "Parallel tangents",
        "kind": "proof",
        "values": {
          "r": 5
        },
        "mode": "worked",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": ""
      },
      {
        "id": "challengeA",
        "label": "Prove parallel",
        "kind": "proof",
        "values": {
          "r": 4
        },
        "mode": "challenge",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": "Given diameter AB, prove tangents at A and B are parallel.",
        "proof": {
          "cards": [
            "OA and OB lie on diameter AB.",
            "Each tangent is perpendicular to its contact radius.",
            "Both tangents are perpendicular to the same line AB.",
            "Therefore the tangents are parallel.",
            "The tangents meet at the centre."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              0,
              2,
              3
            ]
          ]
        }
      },
      {
        "id": "challengeB",
        "label": "Prove normal",
        "kind": "normal",
        "values": {
          "r": 5,
          "s": 7
        },
        "mode": "challenge",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": "Prove the normal at P passes through the centre.",
        "proof": {
          "cards": [
            "The tangent at P is perpendicular to OP (Theorem 10.1).",
            "There is exactly one perpendicular through P to that tangent.",
            "The normal is that perpendicular.",
            "It is the line OP, which contains O.",
            "The normal is any secant."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              0,
              2,
              3
            ],
            [
              2,
              0,
              1,
              3
            ],
            [
              0,
              2,
              1,
              3
            ]
          ]
        }
      },
      {
        "id": "challengeC",
        "label": "Prove equal lengths",
        "kind": "equal",
        "values": {
          "r": 5,
          "d": 12,
          "a": 20
        },
        "mode": "challenge",
        "controls": [],
        "ask": [],
        "quiz": [],
        "prompt": "Prove PQ=PR using RHS.",
        "proof": {
          "cards": [
            "OQ = OR (radii).",
            "OP is common to both triangles.",
            "OQP and ORP are right triangles by Theorem 10.1.",
            "The triangles are congruent by RHS.",
            "PQ = PR by CPCT.",
            "The two tangent lines have finite equal lengths."
          ],
          "valid": [
            [
              0,
              1,
              2,
              3,
              4
            ],
            [
              0,
              2,
              1,
              3,
              4
            ],
            [
              1,
              0,
              2,
              3,
              4
            ],
            [
              1,
              2,
              0,
              3,
              4
            ],
            [
              2,
              0,
              1,
              3,
              4
            ],
            [
              2,
              1,
              0,
              3,
              4
            ]
          ]
        }
      }
    ],
    "features": [],
    "sliders": []
  }
];
export function getPreset(sim,state){return sim.presets.find(p=>p.id===state.preset)||sim.presets[0];}
export function getInitialCrState(sim,id){const p=sim.presets.find(p=>p.id===id)||sim.presets[0];return {preset:p.id,values:{...p.values},progress:p.mode==='explore'?100:0,feature:sim.features[0]||'',overlay:true};}
export function getVisibleCrSliders(sim,state){return getPreset(sim,state).controls;}
