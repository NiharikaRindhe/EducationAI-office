export const PR_SIMS = [
  {
    "id": "C07-S02",
    "title": "Probability Scale Explorer",
    "reference": "7.1.2, pp.157–159; Exercise 7.1",
    "phase": 1,
    "kind": "scale",
    "objective": "Place likelihood on a 0–1 scale and distinguish impossible, certain and intermediate events.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "k": 3
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "k": 3
        },
        "question": "Six cards: three purple. What fraction is purple?",
        "answer": "1/2",
        "reason": "Three of the six equally likely cards match.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Three of the six equally likely cards match.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "k": 4
        },
        "question": "Four purple cards out of six: probability of purple?",
        "answer": "2/3",
        "reason": "Each of six individual cards is equally likely.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Each of six individual cards is equally likely.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "k": 6
        },
        "question": "All six cards purple: probability of purple?",
        "answer": "1",
        "reason": "Every elementary outcome is purple.",
        "options": [
          "Every elementary outcome is purple.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "k": 0
        },
        "question": "No purple cards: probability of purple?",
        "answer": "0",
        "reason": "There are no favourable outcomes.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "There are no favourable outcomes."
        ]
      }
    ]
  },
  {
    "id": "C07-S03",
    "title": "Fair Coin Toss Laboratory",
    "reference": "7.2.1–7.2.2, pp.160–161; Exercise 7.2 Q3",
    "phase": 1,
    "kind": "coin",
    "objective": "Compute experimental probability and compare with 1/2.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "event": "H"
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "event": "H"
        },
        "question": "Illustrative recorded result: 10 heads in 20 tosses. Find the observed proportion.",
        "answer": "1/2",
        "reason": "Observed successes divided by trials. A new run can differ.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Observed successes divided by trials. A new run can differ.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "event": "H"
        },
        "question": "Recorded: 12 heads in 20 tosses. Experimental probability of heads?",
        "answer": "3/5",
        "reason": "Divide observed successes by the number of recorded trials.",
        "options": [
          "Divide observed successes by the number of recorded trials.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "event": "T"
        },
        "question": "After 12 heads in 20 tosses, probability of tails on the next fair toss?",
        "answer": "1/2",
        "reason": "An independent fair toss has two equally likely outcomes.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "An independent fair toss has two equally likely outcomes."
        ]
      }
    ]
  },
  {
    "id": "C07-S04",
    "title": "Six-Sided Dice Laboratory",
    "reference": "7.2.1–7.2.2, pp.160–161; Exercise 7.2 Q5–6",
    "phase": 1,
    "kind": "die",
    "objective": "Measure relative frequencies and identify favourable outcomes.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "event": "even",
          "target": 4
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "event": "equal",
          "target": 4
        },
        "question": "Recorded: 8 fours in 50 rolls. Find the empirical probability.",
        "answer": "4/25",
        "reason": "Divide the recorded successes by all recorded rolls.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Divide the recorded successes by all recorded rolls.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "event": "even",
          "target": 4
        },
        "question": "Probability of an even face?",
        "answer": "1/2",
        "reason": "Three of six equally likely faces are even.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "Three of six equally likely faces are even."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "event": "greater",
          "target": 4
        },
        "question": "Probability of a face greater than 4?",
        "answer": "1/3",
        "reason": "Only 5 and 6 satisfy the strict inequality.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Only 5 and 6 satisfy the strict inequality.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "event": "equal",
          "target": 3
        },
        "question": "Recorded: three threes in 12 rolls. Experimental probability?",
        "answer": "1/4",
        "reason": "Use the observed count, not the theoretical count.",
        "options": [
          "Use the observed count, not the theoretical count.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge4",
        "label": "Challenge 4",
        "mode": "challenge",
        "values": {
          "event": "equal",
          "target": 4
        },
        "question": "Recorded: eight fours in 50 rolls. Experimental probability?",
        "answer": "4/25",
        "reason": "Divide eight observed fours by 50 rolls.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "Divide eight observed fours by 50 rolls."
        ]
      }
    ]
  },
  {
    "id": "C07-S05",
    "title": "Fair Versus Biased Experiment",
    "reference": "7.2, pp.163–164; end Q3",
    "phase": 2,
    "kind": "biased",
    "objective": "Recognise when equally likely counting is justified.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "bias": 80,
          "event": "H"
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "bias": 80,
          "event": "H"
        },
        "question": "Hypothetical coin with P(H)=0.8. What is the assumed heads probability?",
        "answer": "4/5",
        "reason": "The assumed probability is 80%, not the number of outcome labels.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "The assumed probability is 80%, not the number of outcome labels.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "bias": 80,
          "event": "T"
        },
        "question": "Weighted coin: P(H)=0.8. Find P(T).",
        "answer": "1/5",
        "reason": "The complementary probabilities sum to one.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "The complementary probabilities sum to one.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "bias": 50,
          "event": "H"
        },
        "question": "For a fair coin, P(H)?",
        "answer": "1/2",
        "reason": "Both outcomes are equally likely in the fair model.",
        "options": [
          "Both outcomes are equally likely in the fair model.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S07",
    "title": "Law of Large Numbers Explorer",
    "reference": "7.2, p.163; Exercise 7.2 Q6",
    "phase": 1,
    "kind": "large",
    "objective": "Understand long-run tendency without expecting monotonic convergence.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "device": "die",
          "event": "equal",
          "target": 3
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "device": "die",
          "event": "equal",
          "target": 3
        },
        "question": "A fair die is rolled repeatedly. What theoretical probability remains fixed for face 3?",
        "answer": "1/6",
        "reason": "Each fair roll has six equally likely faces.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Each fair roll has six equally likely faces.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "device": "die",
          "event": "equal",
          "target": 3
        },
        "question": "Theoretical P(3) after 6000 fair rolls?",
        "answer": "1/6",
        "reason": "The theoretical probability is unchanged by trial count.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "The theoretical probability is unchanged by trial count."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "device": "coin",
          "event": "H",
          "target": 3
        },
        "question": "Fair coin: theoretical P(H) after 12 tosses?",
        "answer": "1/2",
        "reason": "More trials do not guarantee a closer result on every run.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "More trials do not guarantee a closer result on every run.",
          "Every category label is equally likely regardless of the model."
        ]
      }
    ]
  },
  {
    "id": "C07-S10",
    "title": "Coloured Sweet Bag Simulator",
    "reference": "7.2.2; Exercise 7.2 Q1, p.165; end Q4(iv)",
    "phase": 1,
    "kind": "sweet",
    "objective": "Calculate probabilities when colour counts differ and use complements.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "red": 3,
          "blue": 2,
          "green": 1,
          "yellow": 0,
          "event": "red",
          "complement": false
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "red": 3,
          "blue": 2,
          "green": 1,
          "yellow": 0,
          "event": "blue",
          "complement": false
        },
        "question": "3 red, 2 blue, 1 green sweets. P(blue)?",
        "answer": "1/3",
        "reason": "Two of six individual sweets are blue.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Two of six individual sweets are blue.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "red": 3,
          "blue": 2,
          "green": 1,
          "yellow": 0,
          "event": "red",
          "complement": true
        },
        "question": "3 red, 2 blue, 1 green: P(not red)?",
        "answer": "1/2",
        "reason": "Three of six individual sweets are not red.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "Three of six individual sweets are not red."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "red": 10,
          "blue": 5,
          "green": 8,
          "yellow": 7,
          "event": "green",
          "complement": false
        },
        "question": "Recorded sample: 10 red, 8 green, 7 yellow, 5 blue. Relative frequency of green?",
        "answer": "4/15",
        "reason": "Use eight observed green sweets out of 30 observations.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Use eight observed green sweets out of 30 observations.",
          "Every category label is equally likely regardless of the model."
        ]
      }
    ]
  },
  {
    "id": "C07-S12",
    "title": "School Survey and Sampling Lab",
    "reference": "7.2.3, pp.162–163; Exercise 7.2 Q2",
    "phase": 2,
    "kind": "survey",
    "objective": "Estimate population proportions and understand sampling bias.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "size": 50,
          "method": "random",
          "mango": 40,
          "grade": 1
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "size": 50,
          "method": "random",
          "mango": 40,
          "grade": 1
        },
        "question": "Recorded: 20 of 50 prefer mango. Estimate mango-preferring students in a school of 1500.",
        "answer": "600",
        "reason": "Multiply the observed proportion by 1500. The estimate need not equal the actual count.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Multiply the observed proportion by 1500. The estimate need not equal the actual count.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "size": 50,
          "method": "random",
          "mango": 40,
          "grade": 1
        },
        "question": "20 of 50 surveyed prefer mango. Estimate the number in a school of 1500.",
        "answer": "600",
        "reason": "Multiply the sample proportion by the population size; this is an estimate.",
        "options": [
          "Multiply the sample proportion by the population size; this is an estimate.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "size": 50,
          "method": "random",
          "mango": 40,
          "grade": 1
        },
        "question": "11 of 40 prefer arts. Estimate the proportion.",
        "answer": "11/40",
        "reason": "Divide the observed arts count by sample size.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "Divide the observed arts count by sample size."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "size": 50,
          "method": "random",
          "mango": 40,
          "grade": 1
        },
        "question": "9 of 40 prefer sports in a sample; estimate the count in 800.",
        "answer": "180",
        "reason": "Multiply 9/40 by 800, not by the sample size.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Multiply 9/40 by 800, not by the sample size.",
          "Every category label is equally likely regardless of the model."
        ]
      }
    ]
  },
  {
    "id": "C07-S16",
    "title": "Event Subset and Complement Lab",
    "reference": "7.3.2, p.167; end Q4",
    "phase": 1,
    "kind": "subset",
    "objective": "Represent events as subsets and identify complements.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "device": "coins",
          "event": "atLeast",
          "complement": false,
          "custom": [],
          "target": 4
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "device": "coins",
          "event": "atLeast",
          "complement": false,
          "custom": [],
          "target": 4
        },
        "question": "Two coins: count the outcomes with at least one head.",
        "answer": "3",
        "reason": "HH, HT and TH are separate outcomes.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "HH, HT and TH are separate outcomes.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "device": "coins",
          "event": "atLeast",
          "complement": false,
          "custom": [],
          "target": 4
        },
        "question": "Two fair coins: P(at least one head)?",
        "answer": "3/4",
        "reason": "HH, HT and TH are distinct equally likely outcomes.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "HH, HT and TH are distinct equally likely outcomes."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "device": "coins",
          "event": "atLeast",
          "complement": true,
          "custom": [],
          "target": 4
        },
        "question": "Two fair coins: P(no heads)?",
        "answer": "1/4",
        "reason": "TT is the only complement outcome.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "TT is the only complement outcome.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "device": "die",
          "event": "greater",
          "complement": false,
          "custom": [],
          "target": 4
        },
        "question": "Fair die: P(greater than 4)?",
        "answer": "1/3",
        "reason": "The event contains faces 5 and 6.",
        "options": [
          "The event contains faces 5 and 6.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S18",
    "title": "Two and Three Coin Outcome Trees",
    "reference": "7.4, pp.168–169, Fig.7.6; end Q4(v), Q12(iii)",
    "phase": 1,
    "kind": "tree",
    "objective": "Build trees and distinguish ordered outcomes from grouped counts.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "coins": 2,
          "event": "exactOne",
          "depth": 3
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "coins": 2,
          "event": "exactOne",
          "depth": 3
        },
        "question": "Two fair coins: how many distinct ordered paths?",
        "answer": "4",
        "reason": "There are two choices at each of two branches.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "There are two choices at each of two branches.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "coins": 2,
          "event": "HH",
          "depth": 3
        },
        "question": "Two coins: P(HH)?",
        "answer": "1/4",
        "reason": "The two independent branch probabilities multiply.",
        "options": [
          "The two independent branch probabilities multiply.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "coins": 2,
          "event": "exactOne",
          "depth": 3
        },
        "question": "Two coins: one head and one tail?",
        "answer": "1/2",
        "reason": "HT and TH are separate paths.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "HT and TH are separate paths."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "coins": 3,
          "event": "exactTwo",
          "depth": 3
        },
        "question": "Three coins: exactly two heads?",
        "answer": "3/8",
        "reason": "Three disjoint paths among eight ordered paths.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Three disjoint paths among eight ordered paths.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge4",
        "label": "Challenge 4",
        "mode": "challenge",
        "values": {
          "coins": 3,
          "event": "firstTwo",
          "depth": 3
        },
        "question": "Three coins: first H and exactly two heads?",
        "answer": "1/4",
        "reason": "HHT and HTH are the two matching paths.",
        "options": [
          "HHT and HTH are the two matching paths.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S20",
    "title": "Pen Draw With Replacement",
    "reference": "Exercise 7.4 Q2, p.169",
    "phase": 2,
    "kind": "pens",
    "objective": "Use weighted trees and calculate probability of matching colours.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "red": 3,
          "black": 4,
          "green": 2,
          "event": "same",
          "replace": true
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "red": 3,
          "black": 4,
          "green": 2,
          "event": "RB",
          "replace": true,
          "second": "green"
        },
        "question": "3 red, 4 black, 2 green pens. Find probability of red then green with replacement.",
        "answer": "2/27",
        "reason": "Multiply the two independent branch weights, 3/9 and 2/9.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Multiply the two independent branch weights, 3/9 and 2/9.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "red": 3,
          "black": 4,
          "green": 2,
          "event": "same",
          "replace": true
        },
        "question": "3 red, 4 black, 2 green: P(same colour in two draws with replacement)?",
        "answer": "29/81",
        "reason": "Add the disjoint squared colour probabilities.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Add the disjoint squared colour probabilities.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "red": 3,
          "black": 4,
          "green": 2,
          "event": "RB",
          "replace": true,
          "second": "green"
        },
        "question": "Same box: P(red then green)?",
        "answer": "2/27",
        "reason": "The first pen is restored before the second draw.",
        "options": [
          "The first pen is restored before the second draw.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S21",
    "title": "Ball Draw Without Replacement",
    "reference": "End Q10, Q12(ii), Q13, pp.171–172",
    "phase": 3,
    "kind": "balls",
    "objective": "Understand dependent draws and updated sample spaces.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "red": 4,
          "blue": 5,
          "event": "RB",
          "replace": false,
          "numbered": false
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "red": 4,
          "blue": 5,
          "event": "RB",
          "replace": false,
          "numbered": false
        },
        "question": "4 red, 5 blue. After removing a red, what is the probability of blue next?",
        "answer": "5/8",
        "reason": "Five blue balls remain among eight items.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Five blue balls remain among eight items.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "red": 4,
          "blue": 5,
          "event": "RB",
          "replace": false,
          "numbered": false
        },
        "question": "4 red, 5 blue: P(red then blue) without replacement?",
        "answer": "5/18",
        "reason": "The second draw has eight balls after removing a red.",
        "options": [
          "The second draw has eight balls after removing a red.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "red": 4,
          "blue": 5,
          "event": "BB",
          "replace": false,
          "numbered": false
        },
        "question": "4 red, 5 blue: P(blue then blue) without replacement?",
        "answer": "5/18",
        "reason": "After a blue draw, four blue balls remain out of eight.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "After a blue draw, four blue balls remain out of eight."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "red": 4,
          "blue": 5,
          "event": "all",
          "replace": true,
          "numbered": true
        },
        "question": "Four numbered balls: ordered outcomes with replacement?",
        "answer": "16",
        "reason": "Four choices on each draw give 4 × 4.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Four choices on each draw give 4 × 4.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge4",
        "label": "Challenge 4",
        "mode": "challenge",
        "values": {
          "red": 4,
          "blue": 5,
          "event": "all",
          "replace": false,
          "numbered": true
        },
        "question": "Four numbered balls: ordered outcomes without replacement?",
        "answer": "12",
        "reason": "Four choices then three choices give 4 × 3.",
        "options": [
          "Four choices then three choices give 4 × 3.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S22",
    "title": "Two Dice Sum Matrix",
    "reference": "End Q11–12(i), p.172",
    "phase": 2,
    "kind": "pairs",
    "objective": "Calculate probabilities from ordered dice pairs and nonuniform sums.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "event": "primeSum",
          "target": 7,
          "chart": false
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "event": "primeSum",
          "target": 7,
          "chart": false
        },
        "question": "Two dice: how many ordered pairs give prime sums greater than 5?",
        "answer": "8",
        "reason": "Six pairs give 7 and two pairs give 11.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Six pairs give 7 and two pairs give 11.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "event": "primeSum",
          "target": 7,
          "chart": false
        },
        "question": "Prime sums greater than 5 on two fair dice?",
        "answer": "2/9",
        "reason": "Sum 7 occurs six ways and sum 11 occurs two ways.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "Sum 7 occurs six ways and sum 11 occurs two ways."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "event": "sum",
          "target": 13,
          "chart": false
        },
        "question": "Probability of sum 13?",
        "answer": "0",
        "reason": "No pair of faces sums to 13.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "No pair of faces sums to 13.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "event": "all",
          "target": 7,
          "chart": false
        },
        "question": "Probability of a sum between 2 and 12 inclusive?",
        "answer": "1",
        "reason": "Every ordered pair gives a sum in that range.",
        "options": [
          "Every ordered pair gives a sum in that range.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S23",
    "title": "Spinner Probability Wheel",
    "reference": "End Q9, p.171, Fig.7.7",
    "phase": 2,
    "kind": "spinner",
    "objective": "Link equally sized sectors to favourable outcome counts.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "event": "multiple",
          "target": 3,
          "weighted": false
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "event": "multiple",
          "target": 3,
          "weighted": false
        },
        "question": "Eight equal sectors: P(multiple of 3)?",
        "answer": "1/4",
        "reason": "Only 3 and 6 match.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "Only 3 and 6 match.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "event": "equal",
          "target": 8,
          "weighted": false
        },
        "question": "Eight equal sectors: P(8)?",
        "answer": "1/8",
        "reason": "One of eight equally sized sectors matches.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "One of eight equally sized sectors matches.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "event": "odd",
          "target": 3,
          "weighted": false
        },
        "question": "P(odd)?",
        "answer": "1/2",
        "reason": "Four sectors are odd.",
        "options": [
          "Four sectors are odd.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge3",
        "label": "Challenge 3",
        "mode": "challenge",
        "values": {
          "event": "greater",
          "target": 2,
          "weighted": false
        },
        "question": "P(greater than 2)?",
        "answer": "3/4",
        "reason": "Six sectors match.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly.",
          "Six sectors match."
        ]
      },
      {
        "id": "challenge4",
        "label": "Challenge 4",
        "mode": "challenge",
        "values": {
          "event": "all",
          "target": 3,
          "weighted": false
        },
        "question": "P(less than 9)?",
        "answer": "1",
        "reason": "All eight sectors match.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "All eight sectors match.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge5",
        "label": "Challenge 5",
        "mode": "challenge",
        "values": {
          "event": "multiple",
          "target": 3,
          "weighted": false
        },
        "question": "P(multiple of 3)?",
        "answer": "1/4",
        "reason": "Only sectors 3 and 6 match.",
        "options": [
          "Only sectors 3 and 6 match.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  },
  {
    "id": "C07-S26",
    "title": "Geometric Probability Drop Zone",
    "reference": "End Q16, p.173, Fig.7.8",
    "phase": 3,
    "kind": "geo",
    "objective": "Relate uniform random location probability to area ratios.",
    "presets": [
      {
        "id": "explore",
        "label": "Explore",
        "mode": "explore",
        "values": {
          "w": 3,
          "h": 2,
          "d": 1
        }
      },
      {
        "id": "guided",
        "label": "Guided experiment",
        "mode": "guided",
        "values": {
          "w": 3,
          "h": 2,
          "d": 1
        },
        "question": "Uniform point in the supplied 3 m × 2 m rectangle. Find the area ratio for a 1 m diameter circle.",
        "answer": "pi/24",
        "reason": "The circle area is π/4 and the rectangle area is 6.",
        "options": [
          "Every category label is equally likely regardless of the model.",
          "The circle area is π/4 and the rectangle area is 6.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      },
      {
        "id": "challenge1",
        "label": "Challenge 1",
        "mode": "challenge",
        "values": {
          "w": 3,
          "h": 2,
          "d": 1
        },
        "question": "Uniform point in a 3 m × 2 m rectangle with a centred circle of diameter 1 m. P(inside)?",
        "answer": "pi/24",
        "reason": "Divide the circle area by the rectangle area.",
        "options": [
          "A short run must reproduce theoretical proportions exactly.",
          "Divide the circle area by the rectangle area.",
          "Every category label is equally likely regardless of the model."
        ]
      },
      {
        "id": "challenge2",
        "label": "Challenge 2",
        "mode": "challenge",
        "values": {
          "w": 4,
          "h": 4,
          "d": 2
        },
        "question": "If the radius doubles in a sufficiently large fixed rectangle, by what factor does the probability change?",
        "answer": "4",
        "reason": "Area scales with the square of radius, provided containment holds.",
        "options": [
          "Area scales with the square of radius, provided containment holds.",
          "Every category label is equally likely regardless of the model.",
          "A short run must reproduce theoretical proportions exactly."
        ]
      }
    ]
  }
];
export const getPreset=(sim,id)=>sim.presets.find(p=>p.id===id)||sim.presets[0];
