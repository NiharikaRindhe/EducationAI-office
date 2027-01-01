export const MODULES = [
  {
    "id": "CH04-L01",
    "title": "Fractal Carpet and Gasket",
    "activities": [
      "CH04-S01",
      "CH04-S02"
    ]
  },
  {
    "id": "CH04-L02",
    "title": "Snowflake and Self-Similar Art",
    "activities": [
      "CH04-S03",
      "CH04-S04"
    ]
  },
  {
    "id": "CH04-L03",
    "title": "Mental Visualisation and Profiles",
    "activities": [
      "CH04-S05",
      "CH04-S06"
    ]
  },
  {
    "id": "CH04-L04",
    "title": "Polyhedron Structure",
    "activities": [
      "CH04-S07"
    ]
  },
  {
    "id": "CH04-L05",
    "title": "Cube and Cuboid Nets",
    "activities": [
      "CH04-S08",
      "CH04-S09",
      "CH04-S10"
    ]
  },
  {
    "id": "CH04-L06",
    "title": "Other Solid Nets and Curved Surfaces",
    "activities": [
      "CH04-S11",
      "CH04-S12",
      "CH04-S13"
    ]
  },
  {
    "id": "CH04-L07",
    "title": "Shortest Surface Paths",
    "activities": [
      "CH04-S14",
      "CH04-S15"
    ]
  },
  {
    "id": "CH04-L08",
    "title": "Orthographic Projection Foundations",
    "activities": [
      "CH04-S16",
      "CH04-S17"
    ]
  },
  {
    "id": "CH04-L09",
    "title": "Three Views and Shadows",
    "activities": [
      "CH04-S18",
      "CH04-S19"
    ]
  },
  {
    "id": "CH04-L10",
    "title": "Cube Views and Letter Sculptures",
    "activities": [
      "CH04-S20",
      "CH04-S21"
    ]
  },
  {
    "id": "CH04-L11",
    "title": "Reconstruction and Hidden Cubes",
    "activities": [
      "CH04-S22",
      "CH04-S23"
    ]
  },
  {
    "id": "CH04-L12",
    "title": "Isometric Grid and Tetracubes",
    "activities": [
      "CH04-S24",
      "CH04-S25"
    ]
  },
  {
    "id": "CH04-L13",
    "title": "Isometric Drawing and Impossible Geometry",
    "activities": [
      "CH04-S26",
      "CH04-S27"
    ]
  }
];
export const ACTIVITIES = [
  {
    "id": "CH04-S01",
    "num": 1,
    "title": "Sierpinski Carpet – Remove the Middle",
    "source": "70–72; 72 Q3 (carpet connection).",
    "idea": "What happens when the centre ninth is removed again and again?",
    "steps": [
      "Start at step 0 with area 1.",
      "Predict the number of squares after one split.",
      "Split into nine and remove the centre.",
      "Repeat on every remaining square and compare steps 1–3.",
      "Explain the recurrence using one highlighted parent.."
    ],
    "expected": "R_n=8^n; H_n=(8^n−1)/7; remaining area=(8/9)^n. At n=2, 64 squares, 9 holes, area 64/81.",
    "question": "Predict step 3: 512 squares, 73 holes, area 512/729.",
    "guard": "Count holes of all sizes, not removed unit cells at the latest scale; keep step 0 as the intact square.",
    "sliders": [
      {
        "key": "n",
        "label": "Iteration",
        "min": 0,
        "max": 4,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "start",
        "label": "Intact",
        "values": {}
      },
      {
        "id": "two",
        "label": "Step 2",
        "values": {
          "n": 2
        }
      },
      {
        "id": "three",
        "label": "Step 3",
        "values": {
          "n": 3
        }
      }
    ],
    "answer": "512;73;512/729"
  },
  {
    "id": "CH04-S02",
    "num": 2,
    "title": "Sierpinski Gasket – Triangle Fractal",
    "source": "72; Q1–3.",
    "idea": "Why does joining midpoints make four equal triangles, and what remains after repeated removal?",
    "steps": [
      "Join three midpoints.",
      "Check equal side lengths and angles.",
      "Remove central triangle.",
      "Repeat on each remaining triangle.",
      "Compare the number and area of triangles with the carpet.."
    ],
    "expected": "R_n=3^n; H_n=(3^n−1)/2; area=(3/4)^n. At n=2, 9 triangles, 4 holes, area 9/16.",
    "question": "Predict step 4: 81 triangles, 40 holes, area 81/256.",
    "guard": "Use exact midpoints and equilateral geometry; touching at vertices is permitted and does not merge holes.",
    "sliders": [
      {
        "key": "n",
        "label": "Iteration",
        "min": 0,
        "max": 5,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "start",
        "label": "Intact",
        "values": {}
      },
      {
        "id": "two",
        "label": "Step 2",
        "values": {
          "n": 2
        }
      },
      {
        "id": "four",
        "label": "Step 4",
        "values": {
          "n": 4
        }
      }
    ],
    "answer": "81;40;81/256"
  },
  {
    "id": "CH04-S03",
    "num": 3,
    "title": "Koch Snowflake – Perimeter Explorer",
    "source": "73; Q1–3.",
    "idea": "How can a shape fit in a small region yet have an ever-growing perimeter?",
    "steps": [
      "Begin with three unit sides.",
      "Divide a side into thirds.",
      "Replace middle third by two sides of an outward equilateral bump.",
      "Apply to all edges.",
      "Predict and compare side counts, lengths and perimeters.."
    ],
    "expected": "At step n: 3×4^n sides, each length 1/3^n, perimeter 3(4/3)^n. Step 2 gives 48 sides and 16/3 units.",
    "question": "Predict step 3: 192 sides, perimeter 64/9 units.",
    "guard": "Use outward orientation consistently; render finite approximations and never claim the screen shows an infinite fractal.",
    "sliders": [
      {
        "key": "n",
        "label": "Iteration",
        "min": 0,
        "max": 5,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "s",
        "label": "Starting side",
        "min": 1,
        "max": 10,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "start",
        "label": "Triangle",
        "values": {}
      },
      {
        "id": "two",
        "label": "Step 2",
        "values": {
          "n": 2
        }
      },
      {
        "id": "three",
        "label": "Step 3",
        "values": {
          "n": 3
        }
      }
    ],
    "answer": "192;64/9"
  },
  {
    "id": "CH04-S04",
    "num": 4,
    "title": "Fractals in Nature and Art – Self-Similarity Studio",
    "source": "70; 74–75.",
    "idea": "How can the same pattern appear at several scales?",
    "steps": [
      "Find a repeated shape in each motif.",
      "Highlight one small copy.",
      "Compare with the entire motif.",
      "Generate a two- or three-level pattern.",
      "Explain which examples are exact and which approximate.."
    ],
    "expected": "Mathematical examples use exact recursion; nature and architecture may exhibit approximate self-similarity.",
    "question": "Design a motif with three scales and identify the repeating rule.",
    "guard": "Use original artwork; no claim that the simplified illustrations are exact reproductions of specific artworks or monuments.",
    "sliders": [
      {
        "key": "n",
        "label": "Recursion depth",
        "min": 1,
        "max": 5,
        "step": 1,
        "defaultValue": 3,
        "unit": ""
      },
      {
        "key": "s",
        "label": "Copy scale",
        "min": 0.4,
        "max": 0.7,
        "step": 0.05,
        "defaultValue": 0.55,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "tree",
        "label": "Branching tree",
        "values": {}
      },
      {
        "id": "fern",
        "label": "Fern-inspired",
        "values": {}
      },
      {
        "id": "tower",
        "label": "Tower-inspired",
        "values": {}
      },
      {
        "id": "textile",
        "label": "Textile motif",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S05",
    "num": 5,
    "title": "Mental Geometry – Corner Cutting and Rearrangement",
    "source": "75–76; imagination prompts 1–4.",
    "idea": "Can you predict a shape before you see the result of cutting it?",
    "steps": [
      "Visualise a sample word backwards without showing it.",
      "Predict square midpoint cut result.",
      "Reveal and rearrange four corners into a square.",
      "Cut a triangle at thirds.",
      "Cut a square at thirds and classify the resulting shapes.."
    ],
    "expected": "Midpoint square leaves a rotated square; four corner triangles can make another square of equal area. Triangle thirds gives a regular hexagon; square thirds gives an octagon (not regular).",
    "question": "Explain why the eight sides of the cut square are not all equal.",
    "guard": "Prediction precedes visualisation; cut at exact marks; no overlap or area creation during rearrangement.",
    "sliders": [
      {
        "key": "s",
        "label": "Original side",
        "min": 1,
        "max": 10,
        "step": 1,
        "defaultValue": 6,
        "unit": "",
        "presets": [
          "mid",
          "tri",
          "oct"
        ]
      }
    ],
    "presets": [
      {
        "id": "mid",
        "label": "Square midpoints",
        "values": {}
      },
      {
        "id": "tri",
        "label": "Triangle thirds",
        "values": {}
      },
      {
        "id": "oct",
        "label": "Square thirds",
        "values": {}
      },
      {
        "id": "word",
        "label": "Word reversal",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S06",
    "num": 6,
    "title": "Profile Detective – Rotate and Match Solids",
    "source": "76–77; imagination prompts 5–12.",
    "idea": "Can one solid have different outlines from different viewpoints?",
    "steps": [
      "Predict a cube or cylinder outline.",
      "Rotate to compare rectangle and circle for cylinder.",
      "Find circle and triangle for cone.",
      "Explore rectangle/triangle for triangular prism.",
      "Find trapezium/circle for frustum and pentagon/rectangle for pentagonal prism.."
    ],
    "expected": "Outlines depend on viewing direction; multiple solids can produce the same outline.",
    "question": "Find two different solids producing a circular profile and explain why one view is insufficient.",
    "guard": "Use orthographic silhouettes for matching; label orientation; permit multiple correct answers and avoid treating perspective screenshots as projections.",
    "sliders": [
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      },
      {
        "key": "el",
        "label": "Elevation (°)",
        "min": 0,
        "max": 90,
        "step": 5,
        "defaultValue": 25,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "cube",
        "label": "Cube",
        "values": {}
      },
      {
        "id": "cuboid",
        "label": "Cuboid",
        "values": {}
      },
      {
        "id": "cylinder",
        "label": "Cylinder",
        "values": {}
      },
      {
        "id": "cone",
        "label": "Cone",
        "values": {}
      },
      {
        "id": "sphere",
        "label": "Sphere",
        "values": {}
      },
      {
        "id": "tri",
        "label": "Triangular prism",
        "values": {}
      },
      {
        "id": "pent",
        "label": "Pentagonal prism",
        "values": {}
      },
      {
        "id": "frustum",
        "label": "Frustum",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S07",
    "num": 7,
    "title": "Faces, Edges and Vertices – Solid Explorer",
    "source": "78–79.",
    "idea": "How do face, edge and vertex counts change as the number of base sides increases?",
    "steps": [
      "Count cube faces, edges and vertices.",
      "Switch to triangular prism.",
      "Increase base sides to 5, 6, 10.",
      "Repeat with pyramids.",
      "Predict formulas before reveal.."
    ],
    "expected": "n-prism: F=n+2,E=3n,V=2n; n-pyramid: F=n+1,E=2n,V=n+1. For n=10: prism 12,30,20; pyramid 11,20,11.",
    "question": "Find counts for an 8-sided prism and pyramid.",
    "guard": "Polyhedral counts only; separate curved surfaces from planar faces; no duplicate shared edge or vertex IDs.",
    "sliders": [
      {
        "key": "n",
        "label": "Base sides",
        "min": 3,
        "max": 12,
        "step": 1,
        "defaultValue": 4,
        "unit": ""
      },
      {
        "key": "h",
        "label": "Height",
        "min": 1,
        "max": 5,
        "step": 0.5,
        "defaultValue": 2,
        "unit": ""
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "prism",
        "label": "Prism",
        "values": {}
      },
      {
        "id": "pyramid",
        "label": "Pyramid",
        "values": {}
      },
      {
        "id": "ten",
        "label": "10-sided prism",
        "values": {
          "n": 10
        }
      }
    ],
    "answer": "10;24;16;9;16;9"
  },
  {
    "id": "CH04-S08",
    "num": 8,
    "title": "Cube Net Folding Lab",
    "source": "80–81; Q1.",
    "idea": "Which arrangements of six squares can actually fold into a cube?",
    "steps": [
      "Inspect a known net from Fig. 4.1.",
      "Predict which of six textbook candidates fold.",
      "Fold one hinge at a time.",
      "Identify overlap or unfilled face.",
      "Explain the outcome.."
    ],
    "expected": "A valid net occupies six distinct cube faces and closes without overlapping faces.",
    "question": "Create a different valid net and identify opposite faces.",
    "guard": "Use exact cell adjacency and 90° fold orientations, not visual proximity alone; textbook candidates need digitised fixture verification before strict scoring.",
    "sliders": [
      {
        "key": "net",
        "label": "Candidate index",
        "min": 1,
        "max": 35,
        "step": 1,
        "defaultValue": 1,
        "unit": "",
        "presets": [
          "custom"
        ]
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "valid",
        "label": "Valid generated net",
        "values": {}
      },
      {
        "id": "invalid",
        "label": "Invalid generated net",
        "values": {}
      },
      {
        "id": "custom",
        "label": "Select hexomino",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S09",
    "num": 9,
    "title": "Find All 11 Cube Nets",
    "source": "81 Q2.",
    "idea": "Why are rotations and flips not counted as different nets?",
    "steps": [
      "Make connected six-square arrangements.",
      "Fold each candidate.",
      "Compare a net with its rotated and reflected versions.",
      "Collect distinct valid nets.",
      "Check gallery completion.."
    ],
    "expected": "There are 11 free cube nets up to translation, rotation and reflection.",
    "question": "Find a new net without duplicating a saved one; explain the symmetry check.",
    "guard": "Canonicalise all eight planar symmetries; check connectedness and folding; six cells alone are insufficient.",
    "sliders": [
      {
        "key": "net",
        "label": "Gallery index",
        "min": 1,
        "max": 11,
        "step": 1,
        "defaultValue": 1,
        "unit": "",
        "presets": [
          "gallery"
        ]
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "gallery",
        "label": "All 11 nets",
        "values": {}
      },
      {
        "id": "editor",
        "label": "Build your own",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S10",
    "num": 10,
    "title": "Cuboid Net and Packaging Workshop",
    "source": "80–81 Q3.",
    "idea": "How do three different side lengths determine a cuboid net?",
    "steps": [
      "Set dimensions 5,3,1 cm.",
      "Identify pairs of congruent faces.",
      "Assemble and fold a net.",
      "Repeat 6,3,2 cm.",
      "Add tabs and separate them from the net.."
    ],
    "expected": "Face pairs have dimensions lw,lh,wh; examples surface areas 46 and 72 cm².",
    "question": "Design a 4×3×2 cm box with a valid net; area 52 cm².",
    "guard": "Matching hinge lengths, six distinct faces, no face overlap; glue flaps excluded from geometric area.",
    "sliders": [
      {
        "key": "a",
        "label": "Length (cm)",
        "min": 1,
        "max": 8,
        "step": 1,
        "defaultValue": 5,
        "unit": ""
      },
      {
        "key": "b",
        "label": "Width (cm)",
        "min": 1,
        "max": 8,
        "step": 1,
        "defaultValue": 3,
        "unit": ""
      },
      {
        "key": "c",
        "label": "Height (cm)",
        "min": 1,
        "max": 8,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "first",
        "label": "5 × 3 × 1",
        "values": {}
      },
      {
        "id": "second",
        "label": "6 × 3 × 2",
        "values": {
          "a": 6,
          "b": 3,
          "c": 2
        }
      },
      {
        "id": "custom",
        "label": "4 × 3 × 2",
        "values": {
          "a": 4,
          "b": 3,
          "c": 2
        }
      }
    ],
    "answer": "52"
  },
  {
    "id": "CH04-S11",
    "num": 11,
    "title": "Tetrahedron, Pyramid and Prism Net Studio",
    "source": "81–82.",
    "idea": "How can flat triangles and rectangles form different solids?",
    "steps": [
      "Compare four-triangle candidates.",
      "Fold the two regular tetrahedron net types.",
      "Construct a square pyramid with equal slant edges.",
      "Build a triangular prism with three matching rectangles.",
      "Check every seam.."
    ],
    "expected": "Regular tetrahedron has two net structures; square pyramid uses one square and four triangles; triangular prism has two congruent triangles and three parallelograms (rectangles for right prism).",
    "question": "Build a right triangular prism with 3–4–5 base and length 6 units.",
    "guard": "Do not assume all pyramids are regular; square pyramid slant triangles must be geometrically consistent; non-right prisms may have oblique faces.",
    "sliders": [
      {
        "key": "s",
        "label": "Side / scale",
        "min": 1,
        "max": 4,
        "step": 1,
        "defaultValue": 2,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "tetra",
        "label": "Tetrahedron: central",
        "values": {}
      },
      {
        "id": "chain",
        "label": "Tetrahedron: chain",
        "values": {}
      },
      {
        "id": "pyramid",
        "label": "Square pyramid",
        "values": {}
      },
      {
        "id": "prism",
        "label": "3–4–5 prism",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S12",
    "num": 12,
    "title": "Cylinder and Cone Unrolling Lab",
    "source": "82.",
    "idea": "What lengths must a flat surface have to wrap a cylinder or cone?",
    "steps": [
      "Unroll a cylinder.",
      "Measure height and rectangle width.",
      "Unroll a cone.",
      "Compare sector arc to base circumference.",
      "Change radius and slant length.."
    ],
    "expected": "Cylinder rectangle 2πr by h; cone sector radius l and arc 2πr, angle 360r/l degrees.",
    "question": "For r=3,l=6, construct 180° sector; for cylinder r=2,h=5, width 4π.",
    "guard": "Require r>0, h>0, l>r for nondegenerate right cone; sector centre must represent apex; no stretch in ideal unfolding.",
    "sliders": [
      {
        "key": "r",
        "label": "Radius",
        "min": 1,
        "max": 6,
        "step": 1,
        "defaultValue": 2,
        "unit": "",
        "presets": [
          "cone",
          "cylinder"
        ]
      },
      {
        "key": "h",
        "label": "Height",
        "min": 1,
        "max": 12,
        "step": 1,
        "defaultValue": 5,
        "unit": "",
        "presets": [
          "cylinder"
        ]
      },
      {
        "key": "l",
        "label": "Slant height",
        "min": 2,
        "max": 15,
        "step": 1,
        "defaultValue": 6,
        "unit": "",
        "presets": [
          "cone"
        ]
      }
    ],
    "presets": [
      {
        "id": "cylinder",
        "label": "Cylinder",
        "values": {}
      },
      {
        "id": "cone",
        "label": "Cone",
        "values": {
          "r": 3,
          "l": 6
        }
      }
    ],
    "answer": "180;4π"
  },
  {
    "id": "CH04-S13",
    "num": 13,
    "title": "Polyhedra and the Sphere Net Challenge",
    "source": "83–84.",
    "idea": "Why do polyhedra have flat nets but a sphere cannot be wrapped perfectly with one unstretched flat sheet?",
    "steps": [
      "Join two square pyramids at bases.",
      "Fold octahedron net.",
      "Inspect pentagonal dodecahedron faces.",
      "Try wrapping sphere with flat strips.",
      "Compare approximation with exact polyhedron net.."
    ],
    "expected": "Regular octahedron has 8 triangular faces and 11 nets; regular dodecahedron 12 pentagons and 43,380 nets as stated by text; sphere requires distortion or cuts with approximation.",
    "question": "Explain why more strips can improve fit but not make an exact flat development.",
    "guard": "Do not promise exhaustive dodecahedron net generation; ideal sphere cannot be flattened isometrically on any open patch; strip visual is approximate.",
    "sliders": [
      {
        "key": "n",
        "label": "Approximation strips",
        "min": 4,
        "max": 24,
        "step": 2,
        "defaultValue": 8,
        "unit": "",
        "presets": [
          "sphere"
        ]
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": "",
        "presets": [
          "octa",
          "dodeca"
        ]
      }
    ],
    "presets": [
      {
        "id": "octa",
        "label": "Octahedron",
        "values": {}
      },
      {
        "id": "dodeca",
        "label": "Dodecahedron",
        "values": {}
      },
      {
        "id": "sphere",
        "label": "Sphere strips",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S14",
    "num": 14,
    "title": "Ant and Laddu – Surface Path Basics",
    "source": "84–85.",
    "idea": "Why does a shortest route on two adjacent faces become straight when unfolded?",
    "steps": [
      "Place ant at side centre and laddu on top centre.",
      "Predict a path across shared edge.",
      "Unfold the two faces.",
      "Compare a bent route with straight route.",
      "Move laddu to edge midpoint.."
    ],
    "expected": "A valid straight segment on the developed face strip gives shortest path within that strip; folding preserves length.",
    "question": "On a unit cube, find adjacent-face-centre route of length 1.",
    "guard": "Endpoints on surface only; path must stay in selected face strip; do not use through-solid Euclidean distance.",
    "sliders": [
      {
        "key": "a",
        "label": "Face depth",
        "min": 1,
        "max": 8,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      },
      {
        "key": "b",
        "label": "Adjacent face depth",
        "min": 1,
        "max": 8,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      },
      {
        "key": "x",
        "label": "Ant position (%)",
        "min": 0,
        "max": 100,
        "step": 5,
        "defaultValue": 50,
        "unit": ""
      },
      {
        "key": "y",
        "label": "Laddu position (%)",
        "min": 0,
        "max": 100,
        "step": 5,
        "defaultValue": 50,
        "unit": ""
      },
      {
        "key": "offset",
        "label": "Along-edge offset",
        "min": 0,
        "max": 5,
        "step": 0.25,
        "defaultValue": 0,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "centres",
        "label": "Adjacent centres",
        "values": {}
      },
      {
        "id": "edge",
        "label": "Laddu at edge",
        "values": {
          "y": 0
        }
      },
      {
        "id": "custom",
        "label": "Move endpoints",
        "values": {
          "a": 3,
          "b": 4,
          "offset": 1
        }
      }
    ],
    "answer": "1"
  },
  {
    "id": "CH04-S15",
    "num": 15,
    "title": "Shortest Surface Route – Choose the Right Net",
    "source": "86–87.",
    "idea": "Why must several unfoldings be compared before claiming a shortest route?",
    "steps": [
      "Inspect the p.86 line leaving the net.",
      "Reject it as invalid.",
      "Choose another unfolding.",
      "Compare p.87 candidates 42 cm and 40 cm.",
      "Enumerate feasible face sequences before making a global claim.."
    ],
    "expected": "A 24–32 right triangle has diagonal 40 cm; a line leaving the net is not a surface route. Shortest feasible candidate requires exhaustive comparison.",
    "question": "For opposite corners of 3×4×12 cuboid, compare sqrt(193), sqrt(241), sqrt(265); minimum sqrt(193).",
    "guard": "For arbitrary points enumerate simple face sequences with correct edge order; validate segment crossing; 40 cm is a candidate, not automatically proven global minimum from two examples.",
    "sliders": [
      {
        "key": "a",
        "label": "Length",
        "min": 1,
        "max": 32,
        "step": 1,
        "defaultValue": 3,
        "unit": "",
        "presets": [
          "corners"
        ]
      },
      {
        "key": "b",
        "label": "Width",
        "min": 1,
        "max": 32,
        "step": 1,
        "defaultValue": 4,
        "unit": "",
        "presets": [
          "corners"
        ]
      },
      {
        "key": "c",
        "label": "Height",
        "min": 1,
        "max": 32,
        "step": 1,
        "defaultValue": 12,
        "unit": "",
        "presets": [
          "corners"
        ]
      },
      {
        "key": "route",
        "label": "Candidate",
        "min": 1,
        "max": 3,
        "step": 1,
        "defaultValue": 1,
        "unit": "",
        "presets": [
          "corners"
        ]
      }
    ],
    "presets": [
      {
        "id": "corners",
        "label": "Opposite corners",
        "values": {}
      },
      {
        "id": "source",
        "label": "24–32 candidate",
        "values": {}
      },
      {
        "id": "invalid",
        "label": "Line leaves net",
        "values": {}
      }
    ],
    "answer": "√193"
  },
  {
    "id": "CH04-S16",
    "num": 16,
    "title": "Orthographic Projection – Points and Lines",
    "source": "88–89.",
    "idea": "When does a projected line preserve its actual length?",
    "steps": [
      "Place point above plane.",
      "Project along normal.",
      "Place segment parallel to plane.",
      "Tilt it toward normal.",
      "Measure and explain the shortening.."
    ],
    "expected": "For angle θ to plane, projected length L cos θ for 0≤θ≤90°; equal when parallel, zero when perpendicular.",
    "question": "For L=10 and θ=60°, predict projected length 5.",
    "guard": "Orthogonal projection not perspective; zero-length point projection valid; exact lengths separate from display scale.",
    "sliders": [
      {
        "key": "l",
        "label": "Length",
        "min": 1,
        "max": 20,
        "step": 1,
        "defaultValue": 10,
        "unit": ""
      },
      {
        "key": "angle",
        "label": "Angle to plane",
        "min": 0,
        "max": 90,
        "step": 5,
        "defaultValue": 60,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "tilt",
        "label": "Tilt segment",
        "values": {}
      },
      {
        "id": "parallel",
        "label": "Parallel",
        "values": {
          "angle": 0
        }
      },
      {
        "id": "normal",
        "label": "Perpendicular",
        "values": {
          "angle": 90
        }
      }
    ],
    "answer": "5"
  },
  {
    "id": "CH04-S17",
    "num": 17,
    "title": "Polygon Projection and Parallel Lines",
    "source": "89; 94.",
    "idea": "Which geometric properties survive projection?",
    "steps": [
      "Project a square face-on.",
      "Tilt it in one direction.",
      "Rotate it obliquely.",
      "Track two parallel edges.",
      "Tilt edge-on to see degeneration.."
    ],
    "expected": "Nondegenerate parallelogram projection remains a parallelogram; parallel directions stay parallel when not collapsed; lengths and angles need not be preserved.",
    "question": "Find a square projection that is not a square, and an edge-on projection.",
    "guard": "Handle coincident and collapsed lines; textbook parallelism statement needs nondegeneracy qualification.",
    "sliders": [
      {
        "key": "angle",
        "label": "Tilt (°)",
        "min": 0,
        "max": 90,
        "step": 5,
        "defaultValue": 45,
        "unit": ""
      },
      {
        "key": "az",
        "label": "In-plane turn (°)",
        "min": 0,
        "max": 180,
        "step": 5,
        "defaultValue": 30,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "square",
        "label": "Square",
        "values": {}
      },
      {
        "id": "para",
        "label": "Parallelogram",
        "values": {}
      },
      {
        "id": "hex",
        "label": "Hexagon",
        "values": {}
      },
      {
        "id": "edge",
        "label": "Edge-on square",
        "values": {
          "angle": 90,
          "az": 0
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S18",
    "num": 18,
    "title": "Three Views – Solid and Object Matching",
    "source": "90–93; 92–93 Q1–3.",
    "idea": "Why are front, top and side views more informative than a single outline?",
    "steps": [
      "Compare two segments with same front view.",
      "Reveal their other views.",
      "Predict cube/cuboid/cylinder/cone/prism/pyramid views.",
      "Match everyday object profiles from p.93.",
      "Explain ambiguity.."
    ],
    "expected": "Front/top/side share corresponding dimensions; line L²=(F²+T²+S²)/2 in orthogonal views. Single view is not unique; three views can also be ambiguous.",
    "question": "Make two distinct solids with identical one-view silhouette.",
    "guard": "Fix orientation and viewing convention; no assumed unique reconstruction; reviewed original or digitised source fixtures before strict matching.",
    "sliders": [
      {
        "key": "az",
        "label": "Turn model (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "cube",
        "label": "Cube",
        "values": {}
      },
      {
        "id": "cuboid",
        "label": "Cuboid",
        "values": {}
      },
      {
        "id": "cylinder",
        "label": "Cylinder",
        "values": {}
      },
      {
        "id": "cone",
        "label": "Cone",
        "values": {}
      },
      {
        "id": "sphere",
        "label": "Sphere",
        "values": {}
      },
      {
        "id": "tri",
        "label": "Triangular prism",
        "values": {}
      },
      {
        "id": "pyramid",
        "label": "Pyramid",
        "values": {}
      },
      {
        "id": "line",
        "label": "Segment comparison",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S19",
    "num": 19,
    "title": "Torch and Sunlight – Shadow Projection Lab",
    "source": "94.",
    "idea": "How does moving a light farther away change its shadow?",
    "steps": [
      "Predict the shadow for a parallel flat object.",
      "Move torch closer.",
      "Measure shadow width.",
      "Move torch farther away.",
      "Compare to orthographic limit.."
    ],
    "expected": "For parallel object/screen, magnification=(d+g)/d with d light-object and g object-screen; tends to 1 as d increases.",
    "question": "For d=20 cm,g=10 cm, predict magnification 1.5.",
    "guard": "Ideal point light and parallel screen for formula; tilted shapes require ray intersection; no direct Sun viewing or unsafe torch advice.",
    "sliders": [
      {
        "key": "d",
        "label": "Light distance (cm)",
        "min": 5,
        "max": 100,
        "step": 5,
        "defaultValue": 20,
        "unit": ""
      },
      {
        "key": "g",
        "label": "Screen gap (cm)",
        "min": 0,
        "max": 40,
        "step": 5,
        "defaultValue": 10,
        "unit": ""
      },
      {
        "key": "w",
        "label": "Object width (cm)",
        "min": 1,
        "max": 10,
        "step": 1,
        "defaultValue": 5,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "near",
        "label": "Near torch",
        "values": {
          "d": 5
        }
      },
      {
        "id": "example",
        "label": "20 cm / 10 cm",
        "values": {}
      },
      {
        "id": "far",
        "label": "Far light",
        "values": {
          "d": 100
        }
      }
    ],
    "answer": "1.5"
  },
  {
    "id": "CH04-S20",
    "num": 20,
    "title": "Cube Block Builder – Draw Three Views",
    "source": "95 Q1; 97 Q6.",
    "idea": "How do several cubes combine to form different projected silhouettes?",
    "steps": [
      "Build a simple arrangement.",
      "Predict all three grids.",
      "Reveal projections.",
      "Repeat for six p.95 configurations.",
      "Rotate a single cube freely and compare outline shapes.."
    ],
    "expected": "Axis-aligned voxel views are unions of occupied projected cells; a cube can project as square, rectangle or hexagon depending on orientation.",
    "question": "Build a 3-cube L and draw its three views.",
    "guard": "Use one consistent axis orientation; separate voxel occupancy from free-angle continuous silhouettes; source figure transcriptions must be independently checked.",
    "sliders": [
      {
        "key": "x",
        "label": "Cube x",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "y",
        "label": "Cube y",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "z",
        "label": "Cube z",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "L",
        "label": "3-cube L",
        "values": {}
      },
      {
        "id": "stairs",
        "label": "Staircase",
        "values": {}
      },
      {
        "id": "tower",
        "label": "Tower",
        "values": {}
      },
      {
        "id": "row",
        "label": "Row",
        "values": {}
      },
      {
        "id": "corner",
        "label": "Corner",
        "values": {}
      },
      {
        "id": "plate",
        "label": "Plate",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S21",
    "num": 21,
    "title": "Letter Sculpture – C, A and P",
    "source": "95 Q2.",
    "idea": "Can one 3D sculpture show different letters from three directions?",
    "steps": [
      "Construct eight-cube C from image.",
      "Predict top and side silhouettes.",
      "Add cubes while retaining front C and targeting top A.",
      "Try adding cubes for side P.",
      "Invent another letter combination.."
    ],
    "expected": "Each added voxel contributes to three projected cells; target masks can impose conflicting constraints; validate exact glyphs.",
    "question": "Design a different three-letter sculpture or explain why a target is infeasible.",
    "guard": "Use exact printed glyph masks after review, not arbitrary fonts; keep face-connected structure when requested; report infeasible masks instead of inventing solution.",
    "sliders": [
      {
        "key": "x",
        "label": "Cube x",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "y",
        "label": "Cube y",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "z",
        "label": "Cube z",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "C",
        "label": "Generated C mask",
        "values": {}
      },
      {
        "id": "CAP",
        "label": "Generated C/A/P masks",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S22",
    "num": 22,
    "title": "Projection to Solid – Reconstruction Puzzle",
    "source": "96 Q3–4.",
    "idea": "Can different 3D structures produce the same three views?",
    "steps": [
      "Inspect three target views.",
      "Test seven candidate solids.",
      "Build a solid for each of the three groups of target masks.",
      "Compare alternative valid models.",
      "Explain hidden cube ambiguity.."
    ],
    "expected": "A valid model matches all specified silhouettes; multiple arrangements can be correct when hidden cells are unconstrained.",
    "question": "Find two different arrangements with the same three silhouettes, or justify uniqueness for a small fixture.",
    "guard": "Retain all nine masks in three groups as drawn; require exact cell and orientation transcription before scoring; never infer invisible cubes solely from projection.",
    "sliders": [
      {
        "key": "x",
        "label": "Cube x",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "y",
        "label": "Cube y",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "z",
        "label": "Cube z",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "full",
        "label": "Full 2×2×2",
        "values": {}
      },
      {
        "id": "missing",
        "label": "One corner removed",
        "values": {}
      },
      {
        "id": "empty",
        "label": "Build from empty",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S23",
    "num": 23,
    "title": "Hidden Cubes – Layer Counter",
    "source": "97 Q5.",
    "idea": "Why might the number of cubes be larger than the number visible?",
    "steps": [
      "Count visible top cubes.",
      "Predict hidden supports.",
      "Reveal horizontal layers.",
      "Sum layer counts.",
      "Compare another stack with same viewing outline.."
    ],
    "expected": "For a full triangular stack with layers 10,6,3,1, total is 20; hidden occupancy depends on the stated stack model.",
    "question": "For a full five-layer triangular stack, count 35 cubes.",
    "guard": "Do not present 20 as uniquely forced by a single image without full-stack assumption; validate source model with educator.",
    "sliders": [
      {
        "key": "n",
        "label": "Stack layers",
        "min": 1,
        "max": 6,
        "step": 1,
        "defaultValue": 4,
        "unit": ""
      },
      {
        "key": "layer",
        "label": "Show layers from base",
        "min": 0,
        "max": 6,
        "step": 1,
        "defaultValue": 4,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "four",
        "label": "Four layers",
        "values": {}
      },
      {
        "id": "five",
        "label": "Five layers",
        "values": {
          "n": 5,
          "layer": 5
        }
      }
    ],
    "answer": "35"
  },
  {
    "id": "CH04-S24",
    "num": 24,
    "title": "Isometric Cube and Grid – Equal Measure",
    "source": "97–99.",
    "idea": "Why do the three main cube directions have equal projected lengths?",
    "steps": [
      "Compare front and isometric projections.",
      "Balance along body diagonal.",
      "Measure projected edges.",
      "Reveal hidden edges.",
      "Draw unit and 2×2×2 cube on grid.."
    ],
    "expected": "Orthographic view along (1,1,1) gives projected axis lengths sqrt(2/3) times actual and 120° between positive projected axes; outline regular hexagon.",
    "question": "Draw a 2×3×1 cuboid with correct grid counts.",
    "guard": "Equal projected units do not mean actual length equals screen length; distinguish isometric drawing scale from projection scale.",
    "sliders": [
      {
        "key": "a",
        "label": "x units",
        "min": 1,
        "max": 4,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      },
      {
        "key": "b",
        "label": "y units",
        "min": 1,
        "max": 4,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      },
      {
        "key": "c",
        "label": "z units",
        "min": 1,
        "max": 4,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "unit",
        "label": "Unit cube",
        "values": {}
      },
      {
        "id": "double",
        "label": "2 × 2 × 2",
        "values": {
          "a": 2,
          "b": 2,
          "c": 2
        }
      },
      {
        "id": "box",
        "label": "2 × 3 × 1",
        "values": {
          "a": 2,
          "b": 3,
          "c": 1
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S25",
    "num": 25,
    "title": "Tetris to Tetracubes – 3D Arrangement Studio",
    "source": "98–100; 100 Q1.",
    "idea": "Are all four-cube shapes flat, or can some exist only in 3D?",
    "steps": [
      "Build five planar shapes from Fig. 4.8.",
      "Orient four-in-line along each axis.",
      "Create a nonplanar four-cube arrangement.",
      "Compare under rigid rotations.",
      "Draw all distinct models found.."
    ],
    "expected": "Five free planar tetromino forms; for four face-connected cubes there are eight rotation-distinct tetracubes including the two mirror-handed nonplanar forms.",
    "question": "Construct a 3D tripod and two mirrored bent chains; explain why handedness may matter.",
    "guard": "For 3D count use proper rotations only; if reflections identified, state changed equivalence convention; source does not give total count, so eight is a proposed derived developer check.",
    "sliders": [
      {
        "key": "index",
        "label": "Tetracube index",
        "min": 1,
        "max": 8,
        "step": 1,
        "defaultValue": 1,
        "unit": "",
        "presets": [
          "gallery"
        ]
      },
      {
        "key": "az",
        "label": "Turn (°)",
        "min": 0,
        "max": 360,
        "step": 5,
        "defaultValue": 35,
        "unit": ""
      },
      {
        "key": "x",
        "label": "Cube x",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": "",
        "presets": [
          "editor"
        ]
      },
      {
        "key": "y",
        "label": "Cube y",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": "",
        "presets": [
          "editor"
        ]
      },
      {
        "key": "z",
        "label": "Cube z",
        "min": 0,
        "max": 3,
        "step": 1,
        "defaultValue": 0,
        "unit": "",
        "presets": [
          "editor"
        ]
      }
    ],
    "presets": [
      {
        "id": "gallery",
        "label": "8 rotation classes",
        "values": {}
      },
      {
        "id": "editor",
        "label": "Build four cubes",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S26",
    "num": 26,
    "title": "Isometric Drawing Workshop",
    "source": "99–101; 101 Q2.",
    "idea": "How can counting edges along three directions accurately describe a solid?",
    "steps": [
      "Draw a row along depth.",
      "Repeat along height and length.",
      "Draw L-shaped, T-shaped and stepped reference solids.",
      "Count units along each axis.",
      "Toggle reference overlay.."
    ],
    "expected": "Parallel model edges stay parallel, projected unit distances equal along principal directions; valid drawing follows consistent vertex connectivity.",
    "question": "Draw a fictional staircase using three steps and label all axes.",
    "guard": "Use exact model coordinates, not guessed image pixels; source drawings need reviewed dimensions where no numeric labels provided.",
    "sliders": [
      {
        "key": "x",
        "label": "Vertex x",
        "min": 0,
        "max": 4,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "y",
        "label": "Vertex y",
        "min": 0,
        "max": 4,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "z",
        "label": "Vertex z",
        "min": 0,
        "max": 4,
        "step": 1,
        "defaultValue": 0,
        "unit": ""
      },
      {
        "key": "axis",
        "label": "Axis (1=x, 2=y, 3=z)",
        "min": 1,
        "max": 3,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "stairs",
        "label": "Staircase",
        "values": {}
      },
      {
        "id": "L",
        "label": "L shape",
        "values": {}
      },
      {
        "id": "T",
        "label": "T shape",
        "values": {}
      }
    ],
    "answer": ""
  },
  {
    "id": "CH04-S27",
    "num": 27,
    "title": "Impossible Geometry – Ball Path and Impossible Triangle",
    "source": "101–102 Q3–4.",
    "idea": "How can a convincing 2D drawing describe a physically impossible 3D object?",
    "steps": [
      "Trace ball path and local directions.",
      "Assign height changes.",
      "Check whether loop can close with claimed descent.",
      "Recreate impossible triangle as 2D drawing.",
      "Attempt consistent 3D coordinates and explain failure.."
    ],
    "expected": "A closed loop cannot have nonzero net height change; locally convincing segments can impose inconsistent global 3D positions. A 2D illusion does not define unique physical orthographic views.",
    "question": "Create an original impossible loop and mark the inconsistent connection.",
    "guard": "Do not render a single coherent physical model of an impossible drawing; distinguish view-dependent staged illusion from impossible solid; accept explanation rather than unique physical views.",
    "sliders": [
      {
        "key": "n",
        "label": "Number of descents",
        "min": 3,
        "max": 6,
        "step": 1,
        "defaultValue": 3,
        "unit": ""
      },
      {
        "key": "h",
        "label": "Drop per segment",
        "min": 1,
        "max": 4,
        "step": 1,
        "defaultValue": 1,
        "unit": ""
      }
    ],
    "presets": [
      {
        "id": "loop",
        "label": "Impossible descending loop",
        "values": {}
      },
      {
        "id": "triangle",
        "label": "Impossible triangle",
        "values": {}
      }
    ],
    "answer": ""
  }
];
export const getCase=(a,s)=>a.presets.find(p=>p.id===s.preset)||a.presets[0];
export function getInitialState(a,id=a.presets[0].id){const p=a.presets.find(p=>p.id===id)||a.presets[0];return {preset:p.id,values:{...Object.fromEntries(a.sliders.map(c=>[c.key,c.defaultValue])),...p.values},progress:0};}
export const visibleControls=(a,s)=>a.sliders.filter(c=>!c.presets||c.presets.includes(s.preset));
export function clampValue(c,v){const n=Number(v);if(!Number.isFinite(n))return c.defaultValue;return Number(Math.max(c.min,Math.min(c.max,c.min+Math.round((n-c.min)/c.step)*c.step)).toFixed(8));}

for (const a of ACTIVITIES) { if(a.num===9) a.sliders.find(c=>c.key==='az').presets=['editor']; if(a.num===27) a.sliders.forEach(c=>c.presets=['loop']); }
