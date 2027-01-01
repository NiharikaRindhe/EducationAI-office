export const MODULES = [
  {
    "id": "CH07-L01",
    "title": "Equal-Area Partitions and Unit Squares",
    "activities": [
      "CH07-S01",
      "CH07-S02"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L02",
    "title": "Perimeter and Missing Dimensions",
    "activities": [
      "CH07-S03",
      "CH07-S04"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L03",
    "title": "Park Borders and Crosspaths",
    "activities": [
      "CH07-S05",
      "CH07-S06"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L04",
    "title": "Spiral Dissection and Scaling",
    "activities": [
      "CH07-S07",
      "CH07-S08"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L05",
    "title": "Four-Piece Square Rearrangement",
    "activities": [
      "CH07-S09"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L06",
    "title": "Triangle Formula and Altitudes",
    "activities": [
      "CH07-S10",
      "CH07-S11"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L07",
    "title": "Equal-Area Triangles and Sliding Apex",
    "activities": [
      "CH07-S12",
      "CH07-S13"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L08",
    "title": "Reflection and Shortest Routes",
    "activities": [
      "CH07-S14"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L09",
    "title": "Equal-Area Shape Transformations",
    "activities": [
      "CH07-S15"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L10",
    "title": "Polygon Areas and Shaded Regions",
    "activities": [
      "CH07-S16",
      "CH07-S17",
      "CH07-S18"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L11",
    "title": "Parallelogram Dissection and Altitudes",
    "activities": [
      "CH07-S19",
      "CH07-S20"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L12",
    "title": "Fixed Sides and Triangle Dissection",
    "activities": [
      "CH07-S21",
      "CH07-S22"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L13",
    "title": "Rhombus Diagonal Proof",
    "activities": [
      "CH07-S23"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L14",
    "title": "Trapezium Formula and Proofs",
    "activities": [
      "CH07-S24",
      "CH07-S25"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L15",
    "title": "Trapezium Construction and Hexagon Mosaic",
    "activities": [
      "CH07-S26",
      "CH07-S27"
    ],
    "status": "Core"
  },
  {
    "id": "CH07-L16",
    "title": "Real-Life Areas and Unit Conversion",
    "activities": [
      "CH07-S28",
      "CH07-S29"
    ],
    "status": "Core"
  }
];
export const ACTIVITIES = [
  {
    "id": "CH07-S01",
    "num": 1,
    "title": "Equal-Area Square Partition Studio",
    "idea": "Can differently shaped pieces have equal area?",
    "source": "148",
    "module": "CH07-L01",
    "steps": [
      "Split a 6×6 square into four 3×3 regions.",
      "Predict the effect of moving one unit tile from region A to B.",
      "Make a compensating exchange along another boundary.",
      "Check all four region areas and repeat with a different pattern."
    ],
    "expected": "Each region has 9 square units; equal exchanges conserve individual areas, not necessarily shape.",
    "guard": "Require disjoint interiors and complete coverage; compare exact cell counts or polygon areas, not appearances.",
    "question": "Partition an 8×8 square into four distinct-looking connected regions of 16 units each.",
    "controls": [
      {
        "key": "size",
        "label": "Square side (cells)",
        "type": "number",
        "min": 4,
        "max": 10,
        "step": 2
      },
      {
        "key": "cells",
        "label": "Region IDs A/B/C/D, row-major (blank = quadrants)",
        "type": "text"
      },
      {
        "key": "paint",
        "label": "Paint region",
        "type": "select",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "6 × 6",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "size": 6,
          "cells": "",
          "paint": "A"
        }
      },
      {
        "id": "p2",
        "label": "8 × 8 challenge",
        "origin": "Generated practice",
        "values": {
          "size": 8,
          "cells": "",
          "paint": "A"
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S02",
    "num": 2,
    "title": "Rangoli – Count Unit Squares",
    "idea": "Why does the wider-looking rectangle not necessarily need more powder?",
    "source": "149–150",
    "module": "CH07-L01",
    "steps": [
      "Compare 7×4 and 8×3.",
      "Predict which covers more area.",
      "Count rows and columns.",
      "Draw a diagonal in the first rectangle.",
      "Compare the two triangular halves."
    ],
    "expected": "28 cm² versus 24 cm²; each triangular half of the first is 14 cm².",
    "guard": "Uniform powder coverage is an ideal model; fractional cells must be counted by area, not by presence.",
    "question": "Find a different integer rectangle of area 28 cm².",
    "controls": [
      {
        "key": "l",
        "label": "Length A",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "w",
        "label": "Width A",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "l2",
        "label": "Length B",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "w2",
        "label": "Width B",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "7×4 vs 8×3",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "l": 7,
          "w": 4,
          "l2": 8,
          "w2": 3
        }
      },
      {
        "id": "p2",
        "label": "Area 28",
        "origin": "Generated practice",
        "values": {
          "l": 14,
          "w": 2,
          "l2": 7,
          "w2": 4
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S03",
    "num": 3,
    "title": "Area versus Perimeter – Fence and Floor Lab",
    "idea": "Can a longer fence surround a smaller area?",
    "source": "150",
    "module": "CH07-L02",
    "steps": [
      "Build 2×6 and 4×4 rectangles.",
      "Hold perimeter at 16 and vary the shape.",
      "Compare 1×9 against 4×4.",
      "Draw nonrectangular grid counterexamples."
    ],
    "expected": "Same perimeter 16 gives areas 12 and 16; 1×9 perimeter 20 and area 9 versus 4×4 perimeter 16 and area 16.",
    "guard": "Count only exterior boundary segments; disallow self-intersecting polygons; never substitute length for area.",
    "question": "Build two nonrectangular shapes with equal area but different perimeter.",
    "controls": [
      {
        "key": "l",
        "label": "Length A",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "w",
        "label": "Width A",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "l2",
        "label": "Length B",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "w2",
        "label": "Width B",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "mode",
        "label": "Geometry",
        "type": "select",
        "options": [
          "rectangles",
          "grid shapes"
        ]
      },
      {
        "key": "shape1",
        "label": "Grid A cells x,y; x,y",
        "type": "text"
      },
      {
        "key": "shape2",
        "label": "Grid B cells x,y; x,y",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Same perimeter",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "l": 2,
          "w": 6,
          "l2": 4,
          "w2": 4,
          "mode": "rectangles",
          "shape1": "0,0;1,0;0,1;1,1;2,1",
          "shape2": "0,0;1,0;2,0;3,0;0,1"
        }
      },
      {
        "id": "p2",
        "label": "Longer fence",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "l": 1,
          "w": 9,
          "l2": 4,
          "w2": 4,
          "mode": "rectangles",
          "shape1": "0,0;1,0;0,1;1,1;2,1",
          "shape2": "0,0;1,0;2,0;3,0;0,1"
        }
      },
      {
        "id": "p3",
        "label": "Equal grid areas",
        "origin": "Generated practice",
        "values": {
          "l": 2,
          "w": 6,
          "l2": 4,
          "w2": 4,
          "mode": "grid shapes",
          "shape1": "0,0;1,0;0,1;1,1;2,1",
          "shape2": "0,0;1,0;2,0;3,0;0,1"
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S04",
    "num": 4,
    "title": "Missing Sides – Composite Rectangle Puzzle",
    "idea": "How can shared lengths reveal unknown sides?",
    "source": "150 Q1",
    "module": "CH07-L02",
    "steps": [
      "Read each region and shared edge.",
      "Use 21/7=3 to find the right rectangle height.",
      "Derive the upper rectangle width and lower rectangle height.",
      "Solve the unknown 14 in² strip width.",
      "Repeat with the metre-based diagram."
    ],
    "expected": "First missing width 2 in; second top widths 29/4 and 11/4 m, lower height 84/29 m if outlined left rectangle totals 50 m².",
    "guard": "Preserve source diagram topology; retain exact fractions; 50 m² refers to outlined left rectangle, not the union with right strip.",
    "question": "Create a connected diagram with one unknown and justify its value.",
    "controls": [
      {
        "key": "mode",
        "label": "Diagram",
        "type": "select",
        "options": [
          "inch strip",
          "metre composite"
        ]
      },
      {
        "key": "guess",
        "label": "Your missing width or height (fraction allowed)",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Inch puzzle",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "inch strip",
          "guess": "1"
        }
      },
      {
        "id": "p2",
        "label": "Metre puzzle",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "metre composite",
          "guess": "2"
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S05",
    "num": 5,
    "title": "Park Border – Area Difference Explorer",
    "idea": "Does moving the park change the area of the surrounding path?",
    "source": "151 Q2",
    "module": "CH07-L03",
    "steps": [
      "Set outer 14×12 and inner 10×8.",
      "Compute difference.",
      "Move inner rectangle while keeping it inside.",
      "Compare strip decomposition and difference."
    ],
    "expected": "168−80=88 m² for proposed preset; position alone does not change path area.",
    "guard": "Prevent inner rectangle crossing outer boundary; avoid counting corner strips twice; widths alone do not determine area without other dimensions.",
    "question": "Design unequal-width borders around a 12×8 park with outer dimensions 16×11.",
    "controls": [
      {
        "key": "L",
        "label": "Outer length (m)",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 1
      },
      {
        "key": "W",
        "label": "Outer width (m)",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 1
      },
      {
        "key": "l",
        "label": "Park length (m)",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 1
      },
      {
        "key": "w",
        "label": "Park width (m)",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 1
      },
      {
        "key": "x",
        "label": "Left clearance (m)",
        "type": "number",
        "min": 0,
        "max": 20,
        "step": 0.5
      },
      {
        "key": "y",
        "label": "Bottom clearance (m)",
        "type": "number",
        "min": 0,
        "max": 20,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Centred park",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "L": 14,
          "W": 12,
          "l": 10,
          "w": 8,
          "x": 2,
          "y": 2
        }
      },
      {
        "id": "p2",
        "label": "Off-centre",
        "origin": "Generated practice",
        "values": {
          "L": 14,
          "W": 12,
          "l": 10,
          "w": 8,
          "x": 1,
          "y": 3
        }
      },
      {
        "id": "p3",
        "label": "Challenge",
        "origin": "Generated practice",
        "values": {
          "L": 16,
          "W": 11,
          "l": 12,
          "w": 8,
          "x": 1,
          "y": 2
        }
      }
    ],
    "answer": "80"
  },
  {
    "id": "CH07-S06",
    "num": 6,
    "title": "Crosspath Designer – Count the Overlap Once",
    "idea": "Why must a crossing be subtracted when two paths overlap?",
    "source": "151 Q3",
    "module": "CH07-L03",
    "steps": [
      "Predict total path area with 2 m and 1 m widths.",
      "Count horizontal and vertical strips.",
      "Highlight shared 2 m².",
      "Subtract it once.",
      "Move crossing without leaving plot."
    ],
    "expected": "14u+12v−uv; for u=2,v=1, area 38 m².",
    "guard": "Assume full-span perpendicular paths; enforce widths within dimensions; union area cannot exceed plot.",
    "question": "Find the path area if both widths are 1.5 m (36.75 m²).",
    "controls": [
      {
        "key": "u",
        "label": "Horizontal path width (m)",
        "type": "number",
        "min": 0.5,
        "max": 12,
        "step": 0.5
      },
      {
        "key": "v",
        "label": "Vertical path width (m)",
        "type": "number",
        "min": 0.5,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "x",
        "label": "Vertical strip position",
        "type": "number",
        "min": 0,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "y",
        "label": "Horizontal strip position",
        "type": "number",
        "min": 0,
        "max": 12,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "2 and 1",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "u": 2,
          "v": 1,
          "x": 6,
          "y": 4
        }
      },
      {
        "id": "p2",
        "label": "Equal widths",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "u": 1.5,
          "v": 1.5,
          "x": 3,
          "y": 6
        }
      },
      {
        "id": "p3",
        "label": "Move crossing",
        "origin": "Generated practice",
        "values": {
          "u": 2,
          "v": 1,
          "x": 2,
          "y": 7
        }
      }
    ],
    "answer": "36.75"
  },
  {
    "id": "CH07-S07",
    "num": 7,
    "title": "Spiral Tube – Straighten Without Stretching",
    "idea": "How can a bent strip be transformed into a straight strip of equal area?",
    "source": "152 Q4",
    "module": "CH07-L04",
    "steps": [
      "Inspect the width-1 L-shaped hint with legs 5 and 5.",
      "Count its shared corner.",
      "Straighten it to length 9.",
      "Count the nine labelled spiral legs and eight shared corners.",
      "Compare polygon union and arithmetic."
    ],
    "expected": "The source outer leg lengths sum to 120; subtract eight unit-square corner overlaps to obtain 112 square units.",
    "guard": "Lengths are outside extents, not centreline lengths; verify source reconstruction; subtract only genuine overlaps, detect extra intersections.",
    "question": "Design a three-leg nonoverlapping width-2 strip with outer lengths 8,10,8; find area 44.",
    "controls": [
      {
        "key": "w",
        "label": "Strip width",
        "type": "number",
        "min": 1,
        "max": 3,
        "step": 1
      },
      {
        "key": "legs",
        "label": "Outer leg lengths, comma-separated",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "L strip",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "w": 1,
          "legs": "5,5"
        }
      },
      {
        "id": "p2",
        "label": "Nine-leg spiral",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "w": 1,
          "legs": "20,20,20,15,15,10,10,5,5"
        }
      },
      {
        "id": "p3",
        "label": "Three legs",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "w": 2,
          "legs": "8,10,8"
        }
      }
    ],
    "answer": "44"
  },
  {
    "id": "CH07-S08",
    "num": 8,
    "title": "Scale a Shape – Area Multiplier Lab",
    "idea": "What happens to every region when a square is enlarged?",
    "source": "152 Q5",
    "module": "CH07-L04",
    "steps": [
      "Set side 4.",
      "Identify the diagonal and midpoint split.",
      "Record region areas 4,4,8.",
      "Double all lengths.",
      "Compare new areas and increase."
    ],
    "expected": "Areas become 16,16,32; each is four times original, an increase of 300%.",
    "guard": "Scale all vertices together; distinguish new area, absolute increase and percentage increase.",
    "question": "Predict the areas after a scale factor 3/2 (9,9,18).",
    "controls": [
      {
        "key": "s",
        "label": "Original square side",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "k",
        "label": "Linear scale",
        "type": "number",
        "min": 0.5,
        "max": 3,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Double",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "s": 4,
          "k": 2
        }
      },
      {
        "id": "p2",
        "label": "Scale 3/2",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "s": 4,
          "k": 1.5
        }
      },
      {
        "id": "p3",
        "label": "Half scale",
        "origin": "Generated practice",
        "values": {
          "s": 4,
          "k": 0.5
        }
      }
    ],
    "answer": "9;9;18"
  },
  {
    "id": "CH07-S09",
    "num": 9,
    "title": "Four Pieces – Larger Square with a Hole",
    "idea": "How can four pieces form a larger square without creating material?",
    "source": "152 Q6",
    "module": "CH07-L05",
    "steps": [
      "Use reviewed source-inspired perpendicular cuts.",
      "Predict whether outer area can grow.",
      "Cut four rigid pieces.",
      "Rearrange using a validated target.",
      "Measure material and hole separately."
    ],
    "expected": "Material area unchanged; outer square area equals original area plus hole area.",
    "guard": "Use only verified solvable cut presets in guided mode; free mode may not have a target; validate no overlap, exact coverage of square minus hole, rigid motion.",
    "question": "Construct a second valid arrangement with a nonzero hole and explain conservation.",
    "controls": [
      {
        "key": "a",
        "label": "Cut geometry a",
        "type": "number",
        "min": 2,
        "max": 8,
        "step": 1
      },
      {
        "key": "b",
        "label": "Cut geometry b",
        "type": "number",
        "min": 1,
        "max": 7,
        "step": 1
      },
      {
        "key": "progress",
        "label": "Rigid rearrangement",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Four pieces (20 → 25)",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "a": 3,
          "b": 1,
          "progress": 0
        }
      },
      {
        "id": "p2",
        "label": "Second valid preset",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "a": 4,
          "b": 2,
          "progress": 0
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S10",
    "num": 10,
    "title": "Triangle Area – From Rectangle to Any Triangle",
    "idea": "Does the area formula still work when the height falls outside a triangle?",
    "source": "153–154,157 Q1",
    "module": "CH07-L06",
    "steps": [
      "Build base 5 height 4.",
      "Move apex inside base.",
      "Split enclosing rectangle into pieces.",
      "Move apex outside base.",
      "Subtract two right triangles."
    ],
    "expected": "Area is 10 sq units in every case; h is perpendicular distance to the base line.",
    "guard": "Use extended base for obtuse triangles; reject collinear points for positive-area construction; never use sloping length as height.",
    "question": "With base 8 and height 3.5, move apex outside and verify 14.",
    "controls": [
      {
        "key": "b",
        "label": "Base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Perpendicular height",
        "type": "number",
        "min": 0.5,
        "max": 10,
        "step": 0.5
      },
      {
        "key": "x",
        "label": "Apex horizontal coordinate",
        "type": "number",
        "min": -8,
        "max": 20,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Inside altitude",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 5,
          "h": 4,
          "x": 2
        }
      },
      {
        "id": "p2",
        "label": "Outside altitude",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 5,
          "h": 4,
          "x": 7
        }
      },
      {
        "id": "p3",
        "label": "Challenge",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 8,
          "h": 3.5,
          "x": -2
        }
      }
    ],
    "answer": "14"
  },
  {
    "id": "CH07-S11",
    "num": 11,
    "title": "Alternate Bases – Find a Missing Altitude",
    "idea": "Can the same triangle have different heights but the same area?",
    "source": "155,158 Q2",
    "module": "CH07-L06",
    "steps": [
      "Use textbook BC=5, AX=3, AC=4.",
      "Compute area 7.5.",
      "Select AC as base.",
      "Solve BY.",
      "Repeat p.158 BC=6, AX=4, AC=8."
    ],
    "expected": "BY=3.75 units in first case; 3 units in second.",
    "guard": "Construct geometrically consistent triangles from given dimensions; distinguish exact values from drawn pixel readings.",
    "question": "A triangle area is 30 cm² and another base is 12 cm; find height 5 cm.",
    "controls": [
      {
        "key": "b",
        "label": "BC length",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "AX altitude",
        "type": "number",
        "min": 0.5,
        "max": 12,
        "step": 0.5
      },
      {
        "key": "c",
        "label": "AC length",
        "type": "number",
        "min": 0.5,
        "max": 16,
        "step": 0.5
      },
      {
        "key": "base",
        "label": "Selected base",
        "type": "select",
        "options": [
          "BC",
          "AC"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "5, 3, 4",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 5,
          "h": 3,
          "c": 4,
          "base": "BC"
        }
      },
      {
        "id": "p2",
        "label": "6, 4, 8",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 6,
          "h": 4,
          "c": 8,
          "base": "AC"
        }
      }
    ],
    "answer": "5"
  },
  {
    "id": "CH07-S12",
    "num": 12,
    "title": "Median and Midpoint – Equal-Area Triangles",
    "idea": "Why does a median divide a triangle into equal areas?",
    "source": "155,158 Q3,159 Q7",
    "module": "CH07-L07",
    "steps": [
      "Draw a 6×4 rectangle and its diagonals.",
      "Compare four triangle areas.",
      "Drag a general triangle median.",
      "Use equal halves for isosceles SUB.",
      "Join midpoints M,N in XYZ and compare."
    ],
    "expected": "Four 6-unit² regions; SUB=48; XMN is 1/4 of XYZ.",
    "guard": "Midpoints enforced; equal area does not imply congruence; use exact geometric ratios.",
    "question": "If XYZ has area 72 cm², find XMN and the remaining area.",
    "controls": [
      {
        "key": "mode",
        "label": "Construction",
        "type": "select",
        "options": [
          "rectangle",
          "median",
          "midpoint triangle"
        ]
      },
      {
        "key": "b",
        "label": "Base",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "x",
        "label": "Apex x",
        "type": "number",
        "min": -4,
        "max": 20,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Rectangle diagonals",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "mode": "rectangle",
          "b": 6,
          "h": 4,
          "x": 3
        }
      },
      {
        "id": "p2",
        "label": "Median",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "median",
          "b": 12,
          "h": 8,
          "x": 6
        }
      },
      {
        "id": "p3",
        "label": "Midpoint quarter",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "mode": "midpoint triangle",
          "b": 12,
          "h": 12,
          "x": 4
        }
      }
    ],
    "answer": "18;54"
  },
  {
    "id": "CH07-S13",
    "num": 13,
    "title": "Sliding Triangle – Same Base, Same Height",
    "idea": "Can triangles have equal area but different perimeters?",
    "source": "153,156–157",
    "module": "CH07-L07",
    "steps": [
      "Set b=6,h=4.",
      "Move apex along parallel line.",
      "Record constant area.",
      "Compare perimeter at x=0,3,6 and beyond.",
      "Predict whether a maximum exists on an infinite line."
    ],
    "expected": "Area 12; midpoint apex gives perimeter 16; perimeter grows without bound as apex moves away.",
    "guard": "Finite UI slider has a maximum only within its range; distinguish mathematical unbounded domain.",
    "question": "Find the minimum perimeter for base 8,height 3 (18).",
    "controls": [
      {
        "key": "b",
        "label": "Base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "x",
        "label": "Apex x",
        "type": "number",
        "min": -15,
        "max": 25,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Midpoint",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 6,
          "h": 4,
          "x": 3
        }
      },
      {
        "id": "p2",
        "label": "At endpoint",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 6,
          "h": 4,
          "x": 0
        }
      },
      {
        "id": "p3",
        "label": "Challenge",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 8,
          "h": 3,
          "x": 4
        }
      }
    ],
    "answer": "18"
  },
  {
    "id": "CH07-S14",
    "num": 14,
    "title": "Mirror Reflection – Shortest River Route",
    "idea": "How can reflection turn a bent route into a straight route?",
    "source": "156–157,159 Q8",
    "module": "CH07-L08",
    "steps": [
      "Choose house (0,3), tank (8,3), river y=0.",
      "Drag a candidate contact.",
      "Reflect tank to (8,−3).",
      "Find segment intersection.",
      "Verify length and compare to other paths."
    ],
    "expected": "Optimal contact (4,0), length 10 units; reflection preserves one leg.",
    "guard": "Assume straight accessible river and same-side endpoints; no real route or terrain claim; handle finite restricted river separately.",
    "question": "With house (0,2) and tank (9,4), find contact (3,0), length √117.",
    "controls": [
      {
        "key": "d",
        "label": "Horizontal separation",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 1
      },
      {
        "key": "h1",
        "label": "House height",
        "type": "number",
        "min": 1,
        "max": 10,
        "step": 1
      },
      {
        "key": "h2",
        "label": "Tank height",
        "type": "number",
        "min": 1,
        "max": 10,
        "step": 1
      },
      {
        "key": "x",
        "label": "Contact coordinate",
        "type": "number",
        "min": -8,
        "max": 24,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Equal heights",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "d": 8,
          "h1": 3,
          "h2": 3,
          "x": 4
        }
      },
      {
        "id": "p2",
        "label": "Unequal heights",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "d": 9,
          "h1": 2,
          "h2": 4,
          "x": 3
        }
      },
      {
        "id": "p3",
        "label": "Try another contact",
        "origin": "Generated practice",
        "values": {
          "d": 8,
          "h1": 3,
          "h2": 3,
          "x": 1
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S15",
    "num": 15,
    "title": "Śulba-Sūtras – Triangle and Rectangle of Equal Area",
    "idea": "Can shape change while area stays fixed?",
    "source": "158 Q4–5,163 Q5,164 Q6",
    "module": "CH07-L09",
    "steps": [
      "Start with rectangle 8×3.",
      "Construct triangle base 8 height 6.",
      "Compare areas.",
      "Reverse via a triangle midline and rearrangement.",
      "Make a rectangle twice a triangle area."
    ],
    "expected": "Equal area 24; rectangle with base b and height h/2 matches triangle; rectangle b×h doubles its area.",
    "guard": "Keep equal-area construction distinct from dissection; for dissection validate all rigid pieces and support outside-altitude cases using an appropriate construction.",
    "question": "Transform a triangle of base 10 and height 7 into rectangle 10×3.5 or 5×7.",
    "controls": [
      {
        "key": "b",
        "label": "Base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Triangle height",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "mode",
        "label": "Construction",
        "type": "select",
        "options": [
          "equal area",
          "double area"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Equal area 24",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 8,
          "h": 6,
          "mode": "equal area"
        }
      },
      {
        "id": "p2",
        "label": "Challenge",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 10,
          "h": 7,
          "mode": "equal area"
        }
      },
      {
        "id": "p3",
        "label": "Double area",
        "origin": "Generated practice",
        "values": {
          "b": 8,
          "h": 6,
          "mode": "double area"
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S16",
    "num": 16,
    "title": "Polygon Triangulation Studio",
    "idea": "Can a complex polygon be measured using triangles?",
    "source": "159–160 Q1, Q3",
    "module": "CH07-L10",
    "steps": [
      "Split source quadrilateral along AC.",
      "Calculate two triangle areas.",
      "Triangulate convex pentagon.",
      "Triangulate concave example with internal diagonals.",
      "Decompose regular hexagon into six equilateral triangles."
    ],
    "expected": "Quadrilateral 66 cm²; simple n-gon has n−2 triangles in a triangulation; regular hexagon area 6×(s×h/2).",
    "guard": "Do not use a fan that goes outside concave polygons; no crossing diagonals, holes or self-intersections in core model.",
    "question": "Triangulate a concave pentagon in two valid ways and compare total area.",
    "controls": [
      {
        "key": "vertices",
        "label": "Ordered vertices x,y; x,y",
        "type": "text"
      },
      {
        "key": "turn",
        "label": "Starting vertex",
        "type": "number",
        "min": 0,
        "max": 10,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Quadrilateral 66",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "vertices": "0,0;6,-5;12,0;5,6",
          "turn": 0
        }
      },
      {
        "id": "p2",
        "label": "Concave pentagon",
        "origin": "Generated practice",
        "values": {
          "vertices": "0,0;8,0;8,6;4,3;0,6",
          "turn": 0
        }
      },
      {
        "id": "p3",
        "label": "Convex pentagon",
        "origin": "Generated practice",
        "values": {
          "vertices": "0,0;5,0;7,4;3,7;-1,4",
          "turn": 0
        }
      },
      {
        "id": "p4",
        "label": "Regular hexagon (approx coords)",
        "origin": "Generated practice",
        "values": {
          "vertices": "4,0;2,3.464101615;-2,3.464101615;-4,0;-2,-3.464101615;2,-3.464101615",
          "turn": 0
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S17",
    "num": 17,
    "title": "Shaded Regions – Add, Subtract and Compare",
    "idea": "How can unknown coloured regions be found without measuring their outlines?",
    "source": "158 Q6,160 Q2,Q4",
    "module": "CH07-L10",
    "steps": [
      "Recreate three equal squares with line DH.",
      "Compare red and blue area ratios.",
      "Solve red=49.",
      "Subtract two corner triangles from 18×10 rectangle.",
      "Compare opposite triangles of rectangle split by interior point."
    ],
    "expected": "Red=S and blue=S/4: 12.25 and S=144 for total 180; shaded rectangle 110 cm²; blue opposite triangles total half rectangle.",
    "guard": "Use source topology, not pixel area; point inside rectangle; total partition must cover whole without overlap.",
    "question": "For rectangle 12×8, move interior point; show two opposite triangles always total 48.",
    "controls": [
      {
        "key": "mode",
        "label": "Region case",
        "type": "select",
        "options": [
          "three-square ratio",
          "corner subtraction",
          "opposite triangles"
        ]
      },
      {
        "key": "l",
        "label": "Rectangle length",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 1
      },
      {
        "key": "w",
        "label": "Rectangle width",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 1
      },
      {
        "key": "u",
        "label": "Point x fraction",
        "type": "number",
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "v",
        "label": "Point y fraction",
        "type": "number",
        "min": 0,
        "max": 1,
        "step": 0.05
      },
      {
        "key": "red",
        "label": "Red area",
        "type": "number",
        "min": 1,
        "max": 200,
        "step": 0.25
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Three-square ratio",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "three-square ratio",
          "l": 18,
          "w": 10,
          "u": 0.4,
          "v": 0.5,
          "red": 49
        }
      },
      {
        "id": "p2",
        "label": "Shaded rectangle",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "corner subtraction",
          "l": 18,
          "w": 10,
          "u": 0.4,
          "v": 0.5,
          "red": 49
        }
      },
      {
        "id": "p3",
        "label": "Opposite triangles",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "mode": "opposite triangles",
          "l": 12,
          "w": 8,
          "u": 0.35,
          "v": 0.7,
          "red": 49
        }
      }
    ],
    "answer": "48"
  },
  {
    "id": "CH07-S18",
    "num": 18,
    "title": "Half a Quadrilateral – Midpoint Construction",
    "idea": "How can we construct a quadrilateral with exactly half the original area?",
    "source": "160 Q5",
    "module": "CH07-L10",
    "steps": [
      "Split convex ABCD along AC.",
      "Mark midpoint M of AB and N of AD.",
      "Keep quadrilateral AMCN.",
      "Compare triangles AMC and ANC with ABC and ADC.",
      "Repeat with different shapes."
    ],
    "expected": "Area AMCN is half area ABCD since each half shares altitude and half base.",
    "guard": "Use convex nondegenerate input for this method; separately handle concave geometry with valid internal diagonal.",
    "question": "Construct half of a quadrilateral with area 84 cm².",
    "controls": [
      {
        "key": "vertices",
        "label": "Convex ABCD x,y; x,y",
        "type": "text"
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Area 84",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "vertices": "0,0;12,0;12,7;0,7"
        }
      },
      {
        "id": "p2",
        "label": "Skew quadrilateral",
        "origin": "Generated practice",
        "values": {
          "vertices": "0,0;9,0;7,6;-1,4"
        }
      }
    ],
    "answer": "42"
  },
  {
    "id": "CH07-S19",
    "num": 19,
    "title": "Parallelogram – Cut, Slide and Shear",
    "idea": "Why does sliding the top edge preserve area?",
    "source": "161–162 Q1",
    "module": "CH07-L11",
    "steps": [
      "Build b=7,h=4 with offset 2.",
      "Cut along perpendicular.",
      "Slide congruent triangle to opposite end.",
      "Vary offset.",
      "Compare areas and perimeters."
    ],
    "expected": "Area remains 28; perimeter changes and is minimum at zero shear.",
    "guard": "Single triangular cut mode requires suitable offset; use multiple-strip or triangulation proof for large shear; no scaling of pieces.",
    "question": "Find two distinct shears with equal perimeter and area.",
    "controls": [
      {
        "key": "b",
        "label": "Base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 0.5
      },
      {
        "key": "x",
        "label": "Shear offset",
        "type": "number",
        "min": -10,
        "max": 10,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Cut-slide progress",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Cut and slide",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 7,
          "h": 4,
          "x": 2,
          "progress": 0
        }
      },
      {
        "id": "p2",
        "label": "Rectangle",
        "origin": "Generated practice",
        "values": {
          "b": 7,
          "h": 4,
          "x": 0,
          "progress": 0
        }
      },
      {
        "id": "p3",
        "label": "Opposite shear",
        "origin": "Generated practice",
        "values": {
          "b": 7,
          "h": 4,
          "x": -2,
          "progress": 0
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S20",
    "num": 20,
    "title": "Parallelogram – Choose Another Base",
    "idea": "Why must a height correspond to the chosen base?",
    "source": "162–163 Q2–3",
    "module": "CH07-L11",
    "steps": [
      "Solve four textbook area cases.",
      "Use SR=12 and QM=6.",
      "Find area 72.",
      "Switch base to PS=7.6.",
      "Solve QN."
    ],
    "expected": "Areas 28,15,24,8.8 cm²; QN=72/7.6=180/19 cm.",
    "guard": "Perpendicular foot may be outside segment; do not equate height to side unless perpendicular.",
    "question": "A parallelogram area 36 cm² has side 9 cm; find corresponding height 4 cm.",
    "controls": [
      {
        "key": "b",
        "label": "Base",
        "type": "number",
        "min": 1,
        "max": 16,
        "step": 0.2
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 0.2,
        "max": 12,
        "step": 0.2
      },
      {
        "key": "c",
        "label": "Other side",
        "type": "number",
        "min": 0.2,
        "max": 18,
        "step": 0.2
      },
      {
        "key": "base",
        "label": "Choose base",
        "type": "select",
        "options": [
          "first",
          "other"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "12, 6, 7.6",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 12,
          "h": 6,
          "c": 7.6,
          "base": "other"
        }
      },
      {
        "id": "p2",
        "label": "Area 28",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "b": 7,
          "h": 4,
          "c": 5,
          "base": "first"
        }
      },
      {
        "id": "p3",
        "label": "Area 15",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "b": 5,
          "h": 3,
          "c": 5,
          "base": "first"
        }
      },
      {
        "id": "p4",
        "label": "Area 24",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "b": 6,
          "h": 4,
          "c": 5,
          "base": "first"
        }
      },
      {
        "id": "p5",
        "label": "Area 8.8",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "b": 4,
          "h": 2.2,
          "c": 3,
          "base": "first"
        }
      }
    ],
    "answer": "4"
  },
  {
    "id": "CH07-S21",
    "num": 21,
    "title": "Fixed Sides – Rectangle vs Parallelogram",
    "idea": "Can fixed side lengths produce different areas?",
    "source": "163 Q4",
    "module": "CH07-L12",
    "steps": [
      "Set sides 5 and 4.",
      "Compare 90° against 60°.",
      "Rotate hinge.",
      "Observe height as angle changes.",
      "Find maximum area."
    ],
    "expected": "Rectangle area 20 cm²; nonrectangular parallelogram of same sides has smaller area.",
    "guard": "Maintain fixed lengths, positive height; angle 0/180 is degenerate; no need for students to use sine formula.",
    "question": "Find an orientation with height 2 cm and area 10 cm².",
    "controls": [
      {
        "key": "b",
        "label": "Fixed base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "c",
        "label": "Fixed side",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "angle",
        "label": "Included angle (degrees)",
        "type": "number",
        "min": 5,
        "max": 175,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Rectangle",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 5,
          "c": 4,
          "angle": 90
        }
      },
      {
        "id": "p2",
        "label": "60°",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 5,
          "c": 4,
          "angle": 60
        }
      },
      {
        "id": "p3",
        "label": "30°",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 5,
          "c": 4,
          "angle": 30
        }
      }
    ],
    "answer": "10"
  },
  {
    "id": "CH07-S22",
    "num": 22,
    "title": "Isosceles Triangle Dissection and Equilateral Comparison",
    "idea": "How can symmetry help rearrange triangles and compare areas?",
    "source": "164 Q7–9",
    "module": "CH07-L12",
    "steps": [
      "Cut isosceles triangle along altitude.",
      "Rotate one right triangle to form rectangle.",
      "Reverse to form isosceles triangle.",
      "Compare equilateral triangle of side 4 with square and two copies."
    ],
    "expected": "Rectangle width b/2 and height h; for side 4, triangle area 4√3, two 8√3, square 16.",
    "guard": "Reverse rearrangement must use matching right-triangle pieces; equilateral height √3s/2 from Chapter 2; no approximation for equality.",
    "question": "Build an isosceles triangle of area 30 from a 5×6 rectangle.",
    "controls": [
      {
        "key": "b",
        "label": "Base or equilateral side",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Height (isosceles)",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 0.5
      },
      {
        "key": "mode",
        "label": "Geometry",
        "type": "select",
        "options": [
          "isosceles",
          "equilateral"
        ]
      },
      {
        "key": "progress",
        "label": "Rotate cut piece",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Isosceles",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 10,
          "h": 6,
          "mode": "isosceles",
          "progress": 0
        }
      },
      {
        "id": "p2",
        "label": "Equilateral side 4",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "b": 4,
          "h": 3,
          "mode": "equilateral",
          "progress": 0
        }
      }
    ],
    "answer": "30"
  },
  {
    "id": "CH07-S23",
    "num": 23,
    "title": "Rhombus – Diagonal Dissection",
    "idea": "Why is rhombus area half the product of diagonals?",
    "source": "164–166,169 Q1–2",
    "module": "CH07-L13",
    "steps": [
      "Set diagonals 20 and 15.",
      "Cut along both diagonals.",
      "Rearrange four triangles into rectangle 20×7.5.",
      "Compare triangle-addition method.",
      "Reverse rectangle construction."
    ],
    "expected": "Area 150 cm²; equivalent rectangle length d1, width d2/2.",
    "guard": "Require positive diagonals and perpendicular midpoint intersection; same formula also applies to orthodiagonal quadrilaterals but not every quadrilateral.",
    "question": "Convert an 8×3 rectangle to a rhombus with diagonals 8 and 6.",
    "controls": [
      {
        "key": "d1",
        "label": "First diagonal",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "d2",
        "label": "Second diagonal",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Rearrangement progress",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "20 and 15",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "d1": 20,
          "d2": 15,
          "progress": 0
        }
      },
      {
        "id": "p2",
        "label": "Reverse 8×3",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "d1": 8,
          "d2": 6,
          "progress": 100
        }
      }
    ],
    "answer": "24"
  },
  {
    "id": "CH07-S24",
    "num": 24,
    "title": "Trapezium – Decompose into Known Shapes",
    "idea": "Can one area rule work for trapeziums in many orientations?",
    "source": "166–167,169 Q3",
    "module": "CH07-L14",
    "steps": [
      "Build a=8,b=12,h=5.",
      "Cut into rectangle and triangles.",
      "Shift top beyond lower base.",
      "Use subtraction or a parallelogram and triangle.",
      "Solve four rotated textbook diagrams."
    ],
    "expected": "Area 50 in every shift; source areas 136 ft²,420 m²,100 in²,120 ft².",
    "guard": "For overhang use signed difference or valid internal pieces; select actual parallel sides even when vertical/slanted.",
    "question": "Make a trapezium with bases 7 and 13 and height 6, area 60.",
    "controls": [
      {
        "key": "a",
        "label": "Top base",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Bottom base",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 0.5,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "x",
        "label": "Top offset",
        "type": "number",
        "min": -15,
        "max": 24,
        "step": 0.5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "8,12,5",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "a": 8,
          "b": 12,
          "h": 5,
          "x": 2
        }
      },
      {
        "id": "p2",
        "label": "Overhang",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "a": 8,
          "b": 12,
          "h": 5,
          "x": 15
        }
      },
      {
        "id": "p3",
        "label": "Challenge",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "a": 7,
          "b": 13,
          "h": 6,
          "x": 3
        }
      },
      {
        "id": "p4",
        "label": "136 ft² (generated)",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "a": 12,
          "b": 22,
          "h": 8,
          "x": 4
        }
      },
      {
        "id": "p5",
        "label": "420 m² (generated)",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "a": 18,
          "b": 22,
          "h": 21,
          "x": 2
        }
      },
      {
        "id": "p6",
        "label": "100 in² (generated)",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "a": 8,
          "b": 12,
          "h": 10,
          "x": 2
        }
      },
      {
        "id": "p7",
        "label": "120 ft² (generated)",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "a": 8,
          "b": 12,
          "h": 12,
          "x": 2
        }
      }
    ],
    "answer": "60"
  },
  {
    "id": "CH07-S25",
    "num": 25,
    "title": "Two Trapeziums – Build a Parallelogram",
    "idea": "Why does doubling a trapezium reveal its area formula?",
    "source": "168–169",
    "module": "CH07-L14",
    "steps": [
      "Predict joined shape.",
      "Rotate copy around midpoint of a nonparallel connecting side.",
      "Snap edges.",
      "Show supplementary angles.",
      "Compare total and half area."
    ],
    "expected": "Joined parallelogram base a+b, height h; original area h(a+b)/2.",
    "guard": "Rotation must be about shared side midpoint, no interior overlap; maintain parallel edges and positive height.",
    "question": "For a=6,b=10,h=4, construct joined shape and show 32.",
    "controls": [
      {
        "key": "a",
        "label": "Top base",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Bottom base",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 0.5,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "x",
        "label": "Top offset",
        "type": "number",
        "min": -15,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Construction progress",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Two-copy proof",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "a": 6,
          "b": 10,
          "h": 4,
          "x": 2,
          "progress": 0
        }
      },
      {
        "id": "p2",
        "label": "Second construction",
        "origin": "Generated practice",
        "values": {
          "a": 8,
          "b": 16,
          "h": 12,
          "x": 4,
          "progress": 100
        }
      }
    ],
    "answer": "32"
  },
  {
    "id": "CH07-S26",
    "num": 26,
    "title": "Midpoint Trapezium-to-Rectangle – Design 144",
    "idea": "How do midpoints locate an equal-area rectangle?",
    "source": "169 Q4–5,170 Q6",
    "module": "CH07-L15",
    "steps": [
      "Use an isosceles preset.",
      "Mark midpoints I and J.",
      "Draw perpendiculars to base lines through them.",
      "Rotate cut-off triangles into missing regions.",
      "Design a trapezium of area 144."
    ],
    "expected": "Rectangle width (a+b)/2 and height h; e.g. a=10,b=14,h=12 gives 144 cm².",
    "guard": "Simple two-piece corner exchange mode uses verified compatible geometry; for extreme skew use a separately validated dissection or equal-area construction.",
    "question": "Find three different positive integer base-height triples of area 144.",
    "controls": [
      {
        "key": "a",
        "label": "Top base",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "b",
        "label": "Bottom base",
        "type": "number",
        "min": 1,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 0.5,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "x",
        "label": "Top offset",
        "type": "number",
        "min": -15,
        "max": 24,
        "step": 0.5
      },
      {
        "key": "progress",
        "label": "Construction progress",
        "type": "number",
        "min": 0,
        "max": 100,
        "step": 5
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Area 144",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "a": 10,
          "b": 14,
          "h": 12,
          "x": 2,
          "progress": 0
        }
      },
      {
        "id": "p2",
        "label": "Second construction",
        "origin": "Generated practice",
        "values": {
          "a": 8,
          "b": 16,
          "h": 12,
          "x": 4,
          "progress": 100
        }
      }
    ],
    "answer": ""
  },
  {
    "id": "CH07-S27",
    "num": 27,
    "title": "Hexagon Mosaic and Trapezium-to-Triangle",
    "idea": "Can familiar shapes be rearranged or compared using common triangle units?",
    "source": "170 Q7–8",
    "module": "CH07-L15",
    "steps": [
      "Split hexagon into six equal equilateral triangles.",
      "Count units in each region.",
      "Draw trapezium.",
      "Join Z to midpoint A and extend to B on WX line.",
      "Compare equal-area triangles YZA and XBA."
    ],
    "expected": "Area ratio trapezium:triangle:rhombus=3:1:2; WB=WX+ZY; area ZWB equals trapezium.",
    "guard": "Preserve source region arrangement; use convex trapezium and valid line intersections; B may lie beyond X as shown.",
    "question": "If hexagon area 72, find regions 36,12,24.",
    "controls": [
      {
        "key": "mode",
        "label": "Construction",
        "type": "select",
        "options": [
          "hexagon",
          "trapezium"
        ]
      },
      {
        "key": "s",
        "label": "Hexagon side",
        "type": "number",
        "min": 1,
        "max": 10,
        "step": 1
      },
      {
        "key": "a",
        "label": "Top base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "b",
        "label": "Bottom base",
        "type": "number",
        "min": 1,
        "max": 14,
        "step": 1
      },
      {
        "key": "h",
        "label": "Height",
        "type": "number",
        "min": 1,
        "max": 12,
        "step": 1
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Hexagon mosaic",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "hexagon",
          "s": 4,
          "a": 6,
          "b": 10,
          "h": 4
        }
      },
      {
        "id": "p2",
        "label": "Equal-area triangle",
        "origin": "Reconstruction / generated geometry",
        "values": {
          "mode": "trapezium",
          "s": 4,
          "a": 6,
          "b": 10,
          "h": 4
        }
      }
    ],
    "answer": "36;12;24"
  },
  {
    "id": "CH07-S28",
    "num": 28,
    "title": "Area Unit Conversion – Square the Scale",
    "idea": "Why is one square inch not 2.54 square centimetres?",
    "source": "170–171",
    "module": "CH07-L16",
    "steps": [
      "Convert 5 and 7.4 inches to cm.",
      "Convert 5.08 and 11.43 cm to inches.",
      "Tile a square inch in cm coordinates.",
      "Convert 10 in² and 161.29 cm².",
      "Compare ft² and km² conversions."
    ],
    "expected": "12.7,18.796 cm; 2,4.5 in; 1 in²=6.4516 cm²; 10 in²=64.516 cm²; 161.29 cm²=25 in²; 1 ft²=144 in²; 1 km²=1,000,000 m².",
    "guard": "Use exact conversion factors, square linear factors, no guessed regional unit sizes.",
    "question": "Convert 2 acres to ft² (87,120).",
    "controls": [
      {
        "key": "value",
        "label": "Quantity (decimal or fraction)",
        "type": "text"
      },
      {
        "key": "mode",
        "label": "Measure",
        "type": "select",
        "options": [
          "area",
          "length"
        ]
      },
      {
        "key": "from",
        "label": "From",
        "type": "select",
        "options": [
          "in",
          "cm",
          "ft",
          "m",
          "km",
          "acre"
        ]
      },
      {
        "key": "to",
        "label": "To",
        "type": "select",
        "options": [
          "in",
          "cm",
          "ft",
          "m",
          "km",
          "acre"
        ]
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "Square inch",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "value": "1",
          "mode": "area",
          "to": "cm",
          "from": "in"
        }
      },
      {
        "id": "p2",
        "label": "10 square inches",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "value": "10",
          "mode": "area",
          "to": "cm",
          "from": "in"
        }
      },
      {
        "id": "p3",
        "label": "161.29 cm²",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "value": "161.29",
          "mode": "area",
          "to": "in",
          "from": "cm"
        }
      },
      {
        "id": "p4",
        "label": "7.4 inches",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "value": "7.4",
          "mode": "length",
          "to": "cm",
          "from": "in"
        }
      },
      {
        "id": "p5",
        "label": "2 acres",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "value": "2",
          "mode": "area",
          "to": "ft",
          "from": "acre"
        }
      },
      {
        "id": "p6",
        "label": "Square kilometre",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "value": "1",
          "mode": "area",
          "to": "m",
          "from": "km"
        }
      }
    ],
    "answer": "87120"
  },
  {
    "id": "CH07-S29",
    "num": 29,
    "title": "Areas in Real Life – A4, Classroom and Land",
    "idea": "How can a small familiar area help us estimate much larger areas?",
    "source": "170–171",
    "module": "CH07-L16",
    "steps": [
      "Predict area of A4.",
      "Calculate 21×29.7.",
      "Estimate a tabletop in A4 equivalents.",
      "Measure a fictional classroom and school.",
      "Compare area ratios in consistent units."
    ],
    "expected": "A4=623.7 cm²; ratio of areas is unitless after conversion; full sheet packing and area-equivalent count can differ.",
    "guard": "Use synthetic layouts and user-supplied verified reference values only; city comparisons require boundary definition and dated external data; no personal address required.",
    "question": "Estimate a 120×60 cm table in A4-area equivalents (≈11.54); explain why exact packing may differ.",
    "controls": [
      {
        "key": "l",
        "label": "Length (cm)",
        "type": "number",
        "min": 10,
        "max": 2000,
        "step": 10
      },
      {
        "key": "w",
        "label": "Width (cm)",
        "type": "number",
        "min": 10,
        "max": 2000,
        "step": 10
      }
    ],
    "presets": [
      {
        "id": "p1",
        "label": "A4 tabletop challenge",
        "origin": "Lesson-plan numerical premise",
        "values": {
          "l": 120,
          "w": 60
        }
      },
      {
        "id": "p2",
        "label": "Fictional classroom",
        "origin": "Generated practice",
        "values": {
          "l": 800,
          "w": 600
        }
      },
      {
        "id": "p3",
        "label": "Fictional desk",
        "origin": "Generated practice",
        "values": {
          "l": 100,
          "w": 50
        }
      }
    ],
    "answer": "11.54"
  }
];
export function getInitialState(a,id=a.presets[0].id){const p=a.presets.find(p=>p.id===id);if(!p)throw Error("Unknown preset");return {preset:id,values:{...p.values},step:0,edited:false};}
