/**
 * Curriculum-Aligned Biology Registry Data (NCERT Class 6 to Class 10)
 *
 * Coordinate format — ALL values are percentages (0–100) of the image width/height.
 *   coords:   [x, y]   — where the anatomy dot sits on the diagram image
 *   labelPos: [lx, ly] — where the label chip appears (connected by a line)
 *
 * To reposition a label just change these two arrays. Nothing else needs to change.
 *
 * `imagePath` values below are bucket-relative keys. They are rewritten into
 * absolute public URLs at the bottom of this file (see the BIOLOGY_UNITS
 * export), so the diagram components can keep reading `topic.imagePath`
 * unchanged. The diagram PNGs live in the public 'lab-assets' Supabase Storage
 * bucket rather than in git — upload them with `npm run assets:upload-lab`
 * from api/. `fallbackImage` is left alone: it is only ever printed as a
 * filename in the missing-asset panel, never fetched.
 */

import { labAssetUrl } from '../lib/assets';

const BIOLOGY_UNITS_RAW = [
  // ─────────────────────────────────────────────────────────────────────────────
  // UNIT 1 — Food & Components of Food  (Class 6)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "unit_c6_1",
    title: "Class 6",
    grade: "Class 6",
    ncertChapter: "Chapter 1 & 2: Food & Components of Food",
    description: "Sources of vitamins, seed types, germination stages, and fruit diversity",
    topics: [
      {
        id: "vitamin_sources",
        title: "Sources of Essential Vitamins",
        imagePath: "/class 6/Vitamin.png",
        fallbackImage: "Vitamin.png",
        summary: "Nutritional classification of dietary sources for Vitamins A, B, C, D, E, and K essential for metabolic health.",
        components: [
          // ── VITAMIN A SOURCES (Top-Left) ──
          {
            id: "vit_a_carrots",
            label: "Carrots",
            coords: [11, 15],
            labelPos: [2, 5],
            ncertDefinition: "Rich in beta-carotene, an antioxidant precursor converted into Vitamin A in the liver.",
            detailedExplanation: "Carrots contain beta-carotene which the body turns into Vitamin A. Eating carrots helps keep your eyes healthy, prevents night blindness, and supports smooth skin.",
            examTip: "Deficiency causes Night Blindness (Nyctalopia)."
          },
          {
            id: "vit_a_papaya",
            label: "Papaya",
            coords: [21, 16],
            labelPos: [22, 5],
            ncertDefinition: "Fleshy orange fruit packed with carotenoids and Vitamin A precursors.",
            detailedExplanation: "Papayas are rich in Vitamin A precursors that protect your skin and eyesight, while helping your immune system fight off common infections.",
            examTip: "Yellow and orange fruits are rich sources of beta-carotene."
          },
          {
            id: "vit_a_mango",
            label: "Mango",
            coords: [13, 29],
            labelPos: [2, 38],
            ncertDefinition: "Sweet tropical fruit containing high concentration of pro-vitamin A carotenoids.",
            detailedExplanation: "Mangoes are packed with natural fruit sugars and Vitamin A, which helps your body grow properly and maintains clear vision.",
            examTip: "Fat-soluble vitamin stored in the liver."
          },
          {
            id: "vit_a_spinach",
            label: "Spinach",
            coords: [23, 27],
            labelPos: [25, 38],
            ncertDefinition: "Dark green leafy vegetable rich in beta-carotene, lutein, and iron.",
            detailedExplanation: "Spinach provides Vitamin A alongside iron, helping your eyes adjust in dim light and keeping your protective outer skin layer healthy.",
            examTip: "Green leafy vegetables provide both Vitamin A and Vitamin K."
          },

          // ── VITAMIN B COMPLEX SOURCES (Top-Middle) ──
          {
            id: "vit_b_milk",
            label: "Milk",
            coords: [44, 17],
            labelPos: [36, 5],
            ncertDefinition: "Dairy product rich in Vitamin B2 (Riboflavin) and B12 (Cobalamin).",
            detailedExplanation: "Milk provides Vitamin B2 and B12, which help convert the food you eat into daily energy while keeping your nerve cells healthy.",
            examTip: "Vitamin B12 is found primarily in animal products and dairy."
          },
          {
            id: "vit_b_pulses",
            label: "Pulses & Lentils",
            coords: [53, 17],
            labelPos: [51, 5],
            ncertDefinition: "Legumes providing Vitamin B1 (Thiamine), B3 (Niacin), and folate.",
            detailedExplanation: "Pulses and lentils give your body Vitamin B1 (Thiamine), which helps your brain and muscles get energy from carbohydrates.",
            examTip: "Deficiency of Vitamin B1 leads to Beriberi."
          },
          {
            id: "vit_b_bread",
            label: "Whole Grain Bread",
            coords: [54, 27],
            labelPos: [59, 38],
            ncertDefinition: "Unrefined cereal grains rich in B-complex vitamins (B1, B2, B3, B6).",
            detailedExplanation: "Whole grain bread contains B-complex vitamins that break down starches into glucose, giving your body steady energy throughout the day.",
            examTip: "Polishing rice removes the outer B1-rich bran layer."
          },
          {
            id: "vit_b_eggs",
            label: "Eggs",
            coords: [49, 31],
            labelPos: [40, 39],
            ncertDefinition: "Complete protein source rich in Vitamin B12, B5, and biotin.",
            detailedExplanation: "Eggs are packed with Vitamin B12 and biotin, which help build red blood cells and maintain healthy hair, skin, and brain function.",
            examTip: "Egg yolk contains B-complex vitamins and essential lipids."
          },

          // ── VITAMIN C SOURCES (Top-Right) ──
          {
            id: "vit_c_guava",
            label: "Guava",
            coords: [75, 14],
            labelPos: [72, 5],
            ncertDefinition: "Fruit containing exceptionally high Vitamin C concentration per gram.",
            detailedExplanation: "Guavas contain an extraordinarily high amount of Vitamin C, helping your body heal cuts quickly and protecting you against seasonal colds.",
            examTip: "Guava contains more Vitamin C per gram than oranges."
          },
          {
            id: "vit_c_orange",
            label: "Orange",
            coords: [80, 25],
            labelPos: [87, 10],
            ncertDefinition: "Citrus fruit packed with ascorbic acid (Vitamin C).",
            detailedExplanation: "Oranges are loaded with ascorbic acid (Vitamin C), which strengthens your immune system and helps your body absorb iron from plant foods.",
            examTip: "Deficiency of Vitamin C causes Scurvy (bleeding gums)."
          },
          {
            id: "vit_c_pepper",
            label: "Red Bell Pepper",
            coords: [89, 27],
            labelPos: [100, 15],
            ncertDefinition: "Crisp red vegetable containing double the Vitamin C of citrus fruits.",
            detailedExplanation: "Red bell peppers have even more Vitamin C than citrus fruits! They protect your cells from damage and keep your blood vessels strong.",
            examTip: "Vitamin C is water-soluble and easily destroyed by excessive cooking heat."
          },
          {
            id: "vit_c_amla",
            label: "Amla / Gooseberry",
            coords: [74, 30],
            labelPos: [100, 30],
            ncertDefinition: "Indian Gooseberry (Amla) — richest natural plant source of Vitamin C.",
            detailedExplanation: "Amla is the richest natural source of Vitamin C in India. It keeps your gums healthy, prevents scurvy, and fights off infections.",
            examTip: "Amla retains its Vitamin C even when processed due to natural tannic acid protection."
          },

          // ── VITAMIN D SOURCES (Bottom-Left) ──
          {
            id: "vit_d_fish",
            label: "Oily Fish",
            coords: [13, 59],
            labelPos: [-3, 55],
            ncertDefinition: "Fish rich in natural cholecalciferol (Vitamin D3).",
            detailedExplanation: "Oily fish provide natural Vitamin D3, which works like a key to unlock calcium absorption from milk and food into your bones.",
            examTip: "Vitamin D is essential for calcium deposition in bones and teeth."
          },
          {
            id: "vit_d_salmon",
            label: "Salmon",
            coords: [11, 69],
            labelPos: [-3, 76],
            ncertDefinition: "Fatty fish tissue containing high levels of fat-soluble Vitamin D and omega-3.",
            detailedExplanation: "Salmon is rich in Vitamin D and healthy fats, ensuring your skeleton grows strong and preventing bone-weakening conditions like rickets.",
            examTip: "Deficiency of Vitamin D causes Rickets (bowed legs in children)."
          },
          {
            id: "vit_d_milk",
            label: "Milk",
            coords: [22, 66],
            labelPos: [24, 82],
            ncertDefinition: "Dairy milk supplying bioavailable calcium alongside Vitamin D.",
            detailedExplanation: "Drinking milk gives your body both calcium and Vitamin D together, making your bones and teeth hard, strong, and durable.",
            examTip: "Sunlight exposure helps skin synthesize Vitamin D naturally."
          },
          {
            id: "vit_d_mushrooms",
            label: "Mushrooms",
            coords: [18, 77],
            labelPos: [1, 86],
            ncertDefinition: "Fungal source capable of synthesizing ergocalciferol (Vitamin D2) under UV light.",
            detailedExplanation: "Mushrooms absorb sunlight or UV light to produce Vitamin D, offering a plant-friendly way to support your immune system and bone health.",
            examTip: "One of the few non-animal natural dietary sources of Vitamin D."
          },

          // ── VITAMIN E SOURCES (Bottom-Middle) ──
          {
            id: "vit_e_oil",
            label: "Vegetable Oil",
            coords: [43, 63],
            labelPos: [34, 55],
            ncertDefinition: "Plant oils (sunflower, olive, wheat germ) rich in alpha-tocopherol (Vitamin E).",
            detailedExplanation: "Vegetable oils contain Vitamin E, a natural shield that protects cell membranes throughout your body from damage.",
            examTip: "Vitamin E neutralizes free radicals in cell membranes."
          },
          {
            id: "vit_e_almonds",
            label: "Almonds & Nuts",
            coords: [52, 62],
            labelPos: [56, 52],
            ncertDefinition: "Tree nuts supplying concentrated Vitamin E and healthy monounsaturated fats.",
            detailedExplanation: "Almonds provide Vitamin E and healthy fats that nourish your skin cells and protect red blood cells from breaking down.",
            examTip: "Fat-soluble vitamin protecting cellular lipids."
          },
          {
            id: "vit_e_seeds",
            label: "Sunflower Seeds",
            coords: [46, 74],
            labelPos: [39, 83],
            ncertDefinition: "Oil-dense seeds packed with Vitamin E, selenium, and essential fatty acids.",
            detailedExplanation: "Sunflower seeds are packed with Vitamin E, keeping your blood vessels flexible and boosting your body's immune defense.",
            examTip: "Seeds are exceptionally rich in alpha-tocopherol."
          },

          // ── VITAMIN K SOURCES (Bottom-Right) ──
          {
            id: "vit_k_spinach",
            label: "Spinach",
            coords: [76, 58],
            labelPos: [80, 50],
            ncertDefinition: "Dark green leafy vegetable rich in Phylloquinone (Vitamin K1).",
            detailedExplanation: "Spinach is rich in Vitamin K1, which tells your liver to make blood-clotting proteins so small cuts stop bleeding quickly.",
            examTip: "Deficiency of Vitamin K leads to excessive bleeding from minor cuts."
          },
          {
            id: "vit_k_broccoli",
            label: "Broccoli",
            coords: [87, 63],
            labelPos: [96, 56],
            ncertDefinition: "Cruciferous vegetable supplying high Vitamin K and glucosinolates.",
            detailedExplanation: "Broccoli supplies Vitamin K, which guides calcium into your bones and helps your blood clot safely when you get a scrape.",
            examTip: "Green vegetables are the main dietary source of Vitamin K."
          },
          {
            id: "vit_k_cabbage",
            label: "Cabbage",
            coords: [78, 72],
            labelPos: [70, 84],
            ncertDefinition: "Leafy green head containing dietary Vitamin K1 and dietary fiber.",
            detailedExplanation: "Cabbage provides Vitamin K and dietary fiber, keeping your digestive system healthy and supporting normal blood clotting.",
            examTip: "Essential for prothrombin synthesis in liver."
          }
        ]
      },
      {
        id: "seed_structure",
        title: "Types & Diversity of Seeds",
        imagePath: "/class 6/seeds.png",
        fallbackImage: "seeds.png",
        summary: "Monocot and dicot seeds supplying plant proteins, carbohydrates, and healthy fats.",
        components: [
          {
            id: "maize",
            label: "Maize / Corn (Monocot)",
            coords: [18, 25],
            labelPos: [2, 2],
            ncertDefinition: "Single cotyledon grain rich in endosperm starch.",
            detailedExplanation: "Maize (corn) is a monocot grain, meaning it has only one seed leaf (cotyledon). It stores energy as starch in its large endosperm.",
            examTip: "Monocot seed containing single cotyledon (scutellum)."
          },
          {
            id: "wheat",
            label: "Wheat Grains (Monocot)",
            coords: [50, 25],
            labelPos: [50, 2],
            ncertDefinition: "Staple monocot cereal grain with fibrous bran and gluten protein.",
            detailedExplanation: "Wheat is a monocot seed that provides staple energy for bread and rotis. Its outer bran coat is rich in fiber and minerals.",
            examTip: "Rich source of carbohydrates and dietary fiber."
          },
          {
            id: "kidney_beans",
            label: "Kidney Beans / Rajma (Dicot)",
            coords: [80, 25],
            labelPos: [90, 2],
            ncertDefinition: "Dicot leguminous seed with two large food-storing cotyledons.",
            detailedExplanation: "Rajma (kidney bean) is a dicot seed with two large halves (cotyledons) that store proteins to nourish the embryo when it sprouts.",
            examTip: "Dicot seeds split easily into two equal halves (cotyledons)."
          },
          {
            id: "peas",
            label: "Green Peas (Dicot)",
            coords: [18, 68],
            labelPos: [10, 95],
            ncertDefinition: "Spherical seeds developed inside pods containing protein and vitamins.",
            detailedExplanation: "Green peas are dicot seeds protected inside green pods. They store plant protein and sugars for the growing sprout.",
            examTip: "Mendel used pea plants for his landmark genetics experiments."
          },
          {
            id: "sunflower",
            label: "Sunflower Seeds (Oilseed)",
            coords: [50, 68],
            labelPos: [50, 95],
            ncertDefinition: "Oil-bearing seeds packed with unsaturated fats and Vitamin E.",
            detailedExplanation: "Sunflower seeds contain oil-storing cotyledons. The stored fat supplies high energy for the germinating seedling.",
            examTip: "Rich source of essential fatty acids and Vitamin E."
          },
          {
            id: "chickpeas",
            label: "Chickpeas / Chana (Dicot)",
            coords: [80, 68],
            labelPos: [90, 95],
            ncertDefinition: "Protein-dense pulses with prominent embryonic root tip.",
            detailedExplanation: "Chickpeas (chana) are dicot seeds packed with protein. When soaked in water, their tiny embryonic root (radicle) quickly bursts open.",
            examTip: "Soaked chana seeds germinate rapidly showing sprouting."
          }
        ]
      },
      {
        id: "seed_germination",
        title: "Stages of Seed Germination",
        imagePath: "/class 6/seed germination.png",
        fallbackImage: "seed germination.png",
        summary: "Sequential steps of seed germination from dormant seed to established photosynthetic seedling.",
        components: [
          {
            id: "dormant_seed",
            label: "Dormant Seed",
            coords: [7, 60],
            labelPos: [7, 35],
            ncertDefinition: "Dry seed with intact seed coat resting in metabolic dormancy.",
            detailedExplanation: "A dry seed rests in dormancy with a hard protective coat. It stays inactive until it gets water, air, and warmth.",
            examTip: "Requires water, oxygen, and optimum temperature to break dormancy."
          },
          {
            id: "imbibition",
            label: "Imbibition & Swelling",
            coords: [22, 58],
            labelPos: [22, 33],
            ncertDefinition: "Rapid water absorption through micropyle pore causing seed expansion.",
            detailedExplanation: "The seed absorbs water through a tiny pore called the micropyle, swelling up and softening its outer seed coat.",
            examTip: "Imbibition is a physical process driven by water potential gradient."
          },
          {
            id: "radicle",
            label: "Radicle (Primary Root)",
            coords: [38, 62],
            labelPos: [38, 25],
            ncertDefinition: "Embryonic root growing downward into soil.",
            detailedExplanation: "The radicle is the first part to push out of the seed coat. It grows downward into the soil to form the plant's main root.",
            examTip: "Radicle emerges FIRST during germination and shows positive geotropism."
          },
          {
            id: "plumule",
            label: "Plumule (Young Shoot)",
            coords: [52, 40],
            labelPos: [52, 15],
            ncertDefinition: "Embryonic shoot growing upward toward sunlight.",
            detailedExplanation: "The plumule is the embryonic shoot that grows upward toward sunlight, eventually unfolding into stems and green leaves.",
            examTip: "Plumule exhibits positive phototropism (grows toward light)."
          },
          {
            id: "cotyledons",
            label: "Cotyledons & First Leaves",
            coords: [70, 24],
            labelPos: [70, 5],
            ncertDefinition: "Seed leaves expanding to supply food until green leaves unfold.",
            detailedExplanation: "Cotyledons (seed leaves) feed the young sprout using stored food until the plant grows green leaves to make its own food.",
            examTip: "Epigeal germination lifts cotyledons above soil surface."
          },
          {
            id: "seedling",
            label: "Established Seedling",
            coords: [89, 20],
            labelPos: [89, -5],
            ncertDefinition: "Independent young plant with functional root system and leaves.",
            detailedExplanation: "Once the seedling has green leaves and spreading roots, it can perform photosynthesis and live independently as a young plant.",
            examTip: "Marks the end of germination and start of vegetative plant growth."
          }
        ]
      },
      {
        id: "fruit_diversity",
        title: "Diversity of Fruits & Seed Dispersal",
        imagePath: "/class 6/Fruits.png",
        fallbackImage: "Fruits.png",
        summary: "Structures of fleshy and dry fruits derived from fertilized plant ovaries.",
        components: [
          {
            id: "apple",
            label: "Apple (Pome / False Fruit)",
            coords: [18, 30],
            labelPos: [10, 0],
            ncertDefinition: "Fleshy fruit formed mostly from swollen floral thalamus.",
            detailedExplanation: "An apple is a fleshy fruit where the sweet edible part develops from the swollen base of the flower (thalamus).",
            examTip: "False fruit because edible fleshy part is formed from thalamus, not ovary wall."
          },
          {
            id: "banana",
            label: "Banana (Parthenocarpic Berry)",
            coords: [50, 26],
            labelPos: [50, 0],
            ncertDefinition: "Seedless fruit developed naturally without fertilization.",
            detailedExplanation: "Bananas are seedless fruits (parthenocarpic berries) that develop without flower fertilization, providing instant energy.",
            examTip: "Parthenocarpy means development of fruit without fertilization."
          },
          {
            id: "grapes",
            label: "Grapes (Cluster Berries)",
            coords: [82, 28],
            labelPos: [90, 0],
            ncertDefinition: "Juicy berries growing in clusters on climbing vines.",
            detailedExplanation: "Grapes are juicy berries that grow in bunches. Animals eat them and spread the tiny seeds in new locations.",
            examTip: "Berry fruit where pericarp is entirely fleshy."
          },
          {
            id: "mango",
            label: "Mango (Drupe / Stone Fruit)",
            coords: [18, 70],
            labelPos: [10, 95],
            ncertDefinition: "Drupe fruit with fleshy mesocarp and hard stony endocarp.",
            detailedExplanation: "A mango is a stone fruit (drupe) with a juicy middle layer (mesocarp) and a hard inner pit protecting its single seed.",
            examTip: "National fruit of India; edible part is the fleshy mesocarp."
          },
          {
            id: "orange",
            label: "Orange (Hesperidium)",
            coords: [45, 68],
            labelPos: [45, 95],
            ncertDefinition: "Modified citrus berry with leathery peel and juice vesicles.",
            detailedExplanation: "Oranges have a leathery peel filled with oil glands, enclosing juicy segments containing vitamin-rich juice threads.",
            examTip: "Juicy threads inside orange segments are unicellular glandular hairs."
          },
          {
            id: "pomegranate",
            label: "Pomegranate (Seed Arils)",
            coords: [80, 72],
            labelPos: [90, 95],
            ncertDefinition: "Leathery fruit filled with ruby-red juicy seed coats (arils).",
            detailedExplanation: "Pomegranates contain hundreds of juicy ruby-red seeds (arils). The sweet juicy seed coat attracts birds and animals for seed dispersal.",
            examTip: "Edible portion of pomegranate is the fleshy seed coat (aril)."
          }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // UNIT 2 — Living Organisms & Their Habitats  (Class 6)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "unit_c6_2",
    title: "Class 7",
    grade: "Class 6",
    ncertChapter: "Chapter 9: Living Organisms and Their Surroundings",
    description: "Adaptations in desert, aquatic, mountain, and aerial organisms, and the water cycle",
    topics: [
      {
        id: "animal_diversity",
        title: "Animal Diversity & Ecosystem Habitats",
        imagePath: "/class 6/Diversity of animals.png",
        fallbackImage: "Diversity of animals.png",
        summary: "Interconnected pond and terrestrial ecosystem showcasing diverse animal groups and ecological niches.",
        components: [
          {
            id: "bird",
            label: "Aerial Birds (Aves)",
            coords: [26, 14],
            labelPos: [15, -5],
            ncertDefinition: "Warm-blooded flying vertebrates with feathers and light hollow bones.",
            detailedExplanation: "Birds have light hollow bones and feathers, allowing them to fly in the air, build nests in trees, and control insect populations.",
            examTip: "Pneumatic bones reduce body weight for efficient flight."
          },
          {
            id: "butterfly",
            label: "Pollinating Insects",
            coords: [18, 52],
            labelPos: [0, 45],
            ncertDefinition: "Winged arthropod undergoing complete metamorphosis (egg, larva, pupa, adult).",
            detailedExplanation: "Butterflies are flying insects that sip nectar from flowers. As they move from flower to flower, they help plants reproduce through pollination.",
            examTip: "Insects form the largest class (Insecta) in the animal kingdom."
          },
          {
            id: "cow",
            label: "Terrestrial Herbivore",
            coords: [14, 34],
            labelPos: [0, 25],
            ncertDefinition: "Large land mammal adapted for grazing vegetation.",
            detailedExplanation: "Cows are land herbivores with special four-chambered stomachs that allow them to digest tough grass and convert it into milk.",
            examTip: "Ruminant stomach allows digestion of tough cellulose."
          },
          {
            id: "earthworm",
            label: "Soil Burrower (Earthworm)",
            coords: [37, 24],
            labelPos: [37, 0],
            ncertDefinition: "Segmented annelid worm burrowing through moist soil.",
            detailedExplanation: "Earthworms burrow through moist soil, swallowing dirt and leaves. They loosen and aerate the soil, making it fertile for plant roots.",
            examTip: "Called 'Farmer's Friend' because it improves soil fertility."
          },
          {
            id: "ant",
            label: "Social Insects (Ants)",
            coords: [53, 19],
            labelPos: [53, 5],
            ncertDefinition: "Colonial arthropods working in organized division of labor.",
            detailedExplanation: "Ants are social insects that live together in organized colonies underground, cleaning up organic waste and aerating the soil.",
            examTip: "Exhibits complex social behavior and pheromone communication."
          },
          {
            id: "snail",
            label: "Shell-bearing Mollusc",
            coords: [62, 31],
            labelPos: [70, 0],
            ncertDefinition: "Soft-bodied invertebrate protected by a hard calcium carbonate shell.",
            detailedExplanation: "Snails are soft-bodied creatures protected by a hard spiral shell. They glide slowly on a muscular foot lubricated by sticky mucus.",
            examTip: "Moves on a muscular foot lubricated by mucus secretor."
          },
          {
            id: "frog",
            label: "Amphibian (Frog)",
            coords: [62, 49],
            labelPos: [102, 35],
            ncertDefinition: "Cold-blooded vertebrate living in both water and on land.",
            detailedExplanation: "Frogs are amphibians that live both in water and on land. They breathe through gills as tadpoles and through lungs/skin as adults.",
            examTip: "Respires through moist skin in water and lungs on land."
          },
          {
            id: "fish",
            label: "Aquatic Fish (Pisces)",
            coords: [55, 73],
            labelPos: [65, 102],
            ncertDefinition: "Streamlined vertebrate equipped with gills and fins for underwater life.",
            detailedExplanation: "Fish live underwater using a streamlined body shape to swim easily and gills to extract dissolved oxygen from water.",
            examTip: "Gills extract dissolved oxygen from water via countercurrent flow."
          }
        ]
      },
      {
        id: "fish_adaptation",
        title: "Aquatic Adaptation in Fish",
        imagePath: "/class 6/Fish.png",
        fallbackImage: "Fish.png",
        summary: "Specialized anatomical body structures enabling fish to move smoothly and respire underwater.",
        components: [
          {
            id: "streamlined_body",
            label: "Streamlined Body Shape",
            coords: [45, 45],
            labelPos: [45, 95],
            ncertDefinition: "Tapered spindle shape at both head and tail ends.",
            detailedExplanation: "A fish has a smooth, spindle-shaped body that tapers at both ends, helping it slice through water with very little friction or effort.",
            examTip: "High-yield question: 'Why is a fish body streamlined?' -> To reduce water friction."
          },
          {
            id: "gills_operculum",
            label: "Operculum (Gill Cover)",
            coords: [21, 46],
            labelPos: [15, 20],
            ncertDefinition: "Bony flap protecting delicate internal gill filaments.",
            detailedExplanation: "The operculum is a bony flap covering red gill filaments. As water flows through the mouth and over the gills, oxygen passes into the blood.",
            examTip: "Fish absorb dissolved oxygen from water through gill capillaries."
          },
          {
            id: "dorsal_fin",
            label: "Dorsal Fin",
            coords: [55, 15],
            labelPos: [55, 2],
            ncertDefinition: "Sturdy median fin situated on the back of the fish.",
            detailedExplanation: "The dorsal fin on the fish's back acts like a stabilizer, keeping the fish upright and preventing it from rolling over in currents.",
            examTip: "Unpaired fin providing stability in water."
          },
          {
            id: "caudal_fin",
            label: "Caudal (Tail) Fin",
            coords: [88, 48],
            labelPos: [98, 48],
            ncertDefinition: "Powerful fin located at the posterior end of the tail.",
            detailedExplanation: "The tail fin (caudal fin) pushes against the water like a paddle, propelling the fish forward and helping it change direction quickly.",
            examTip: "Primary organ for forward propulsion and directional steering."
          },
          {
            id: "pectoral_fin",
            label: "Pectoral & Pelvic Fins",
            coords: [28, 62],
            labelPos: [20, 88],
            ncertDefinition: "Paired fins positioned on sides and lower belly.",
            detailedExplanation: "Paired side fins (pectoral and pelvic fins) help the fish steer, balance, hover in place, and stop smoothly.",
            examTip: "Homologous to forelimbs and hindlimbs of terrestrial vertebrates."
          },
          {
            id: "scales",
            label: "Slippery Scales & Mucus",
            coords: [45, 30],
            labelPos: [30, 10],
            ncertDefinition: "Flexible overlapping waterproof scales coated in slime.",
            detailedExplanation: "Flexible overlapping scales coated with slippery slime protect the fish's skin from water damage, parasites, and predators.",
            examTip: "Mucus coating makes fish slippery to escape predators."
          }
        ]
      },
      {
        id: "camel_adaptation",
        title: "Desert Adaptation in Camels",
        imagePath: "/class 6/Camel.png",
        fallbackImage: "Camel.png",
        summary: "Anatomical and physiological traits enabling camels to thrive in hot arid desert environments.",
        components: [
          {
            id: "hump",
            label: "Fatty Hump",
            coords: [60, 10],
            labelPos: [60, -5],
            ncertDefinition: "Dorsal mound containing concentrated adipose fat reserves.",
            detailedExplanation: "A camel's hump stores fat (not water!). When food is scarce in the desert, the camel breaks down this fat for energy and water.",
            examTip: "Common myth buster: Hump stores FAT, NOT liquid water directly."
          },
          {
            id: "padded_feet",
            label: "Broad Flat Padded Feet",
            coords: [52, 92],
            labelPos: [52, 102],
            ncertDefinition: "Large cushioned hooves with thick elastic soles.",
            detailedExplanation: "Camels have wide, flat, cushioned hooves. The large surface area spreads out their weight so they don't sink into hot desert sand.",
            examTip: "Large surface area reduces pressure on sand (Pressure = Force/Area)."
          },
          {
            id: "long_legs",
            label: "Long Slender Legs",
            coords: [52, 70],
            labelPos: [30, 75],
            ncertDefinition: "Elongated limbs elevating the main torso.",
            detailedExplanation: "Long, strong legs lift the camel's main body high above the scorching ground heat radiating off the desert sand.",
            examTip: "Distance from ground prevents body overheating from desert surface heat."
          },
          {
            id: "slit_nostrils",
            label: "Slit Nostrils & Muscular Lips",
            coords: [5, 13],
            labelPos: [3, 22],
            ncertDefinition: "Nostrils with tight sphincter muscles and tough leathery mouth.",
            detailedExplanation: "A camel can squeeze its nostrils shut during dust storms to keep sand out, and its tough mouth can chew sharp cactus thorns!",
            examTip: "Prevents sand inhalation during harsh desert sandstorms."
          },
          {
            id: "eyelashes",
            label: "Double Eyelashes & Eyebrows",
            coords: [16, 10],
            labelPos: [10, -5],
            ncertDefinition: "Long interlocking eyelash hairs shielding prominent eyes.",
            detailedExplanation: "Long double rows of thick interlocking eyelashes shield the camel's eyes from blowing sand grains and bright desert sunlight.",
            examTip: "Physical barrier protecting delicate eye membranes in sandstorms."
          }
        ]
      },
      {
        id: "bird_adaptations",
        title: "Avian Adaptations (Duck vs Pigeon)",
        imagePath: "/class 6/Birds.png",
        fallbackImage: "Birds.png",
        summary: "Comparison between aquatic swimming adaptations (Duck) and aerial flight adaptations (Pigeon).",
        components: [
          {
            id: "webbed_feet",
            label: "Webbed Feet (Duck)",
            coords: [25, 82],
            labelPos: [15, 95],
            ncertDefinition: "Flexible skin webs connecting front toes on feet.",
            detailedExplanation: "Ducks have skin webs connecting their toes. These webbed feet act like paddles in the water to push the duck forward while swimming.",
            examTip: "Classic aquatic adaptation in waterfowl."
          },
          {
            id: "flat_beak",
            label: "Flat Scoop Beak (Duck)",
            coords: [9, 23],
            labelPos: [2, 15],
            ncertDefinition: "Broad flattened bill with serrated edges.",
            detailedExplanation: "Ducks have broad, flat beaks with tiny side ridges that scoop up muddy water and filter out small plants, insects, and worms.",
            examTip: "Serrated edges act as a natural strainer."
          },
          {
            id: "hooked_beak",
            label: "Grain-Crushing Beak (Pigeon)",
            coords: [57, 22],
            labelPos: [48, 12],
            ncertDefinition: "Short, stout, pointed beak.",
            detailedExplanation: "Pigeons have short, hard, pointed beaks designed to pick up dry seeds from the ground and crush hard grain shells easily.",
            examTip: "Adaptation for granivorous (seed-eating) diet."
          },
          {
            id: "perching_feet",
            label: "Perching Claws (Pigeon)",
            coords: [68, 80],
            labelPos: [78, 92],
            ncertDefinition: "Slender toes with sharp claws (3 forward, 1 backward).",
            detailedExplanation: "Pigeons have three toes facing forward and one toe facing backward, allowing them to clamp tightly onto tree branches even while sleeping.",
            examTip: "Perching tendon locks toes automatically when knees bend."
          },
          {
            id: "flight_feathers",
            label: "Flight Feathers & Hollow Bones",
            coords: [75, 52],
            labelPos: [95, 40],
            ncertDefinition: "Light aerodynamic feathers and air-filled (pneumatic) bones.",
            detailedExplanation: "Light, overlapping flight feathers catch the air to create lift, while hollow bones keep the bird's body light enough to fly easily.",
            examTip: "Pneumatic bones contain air cavities connected to respiratory air sacs."
          }
        ]
      },
      {
        id: "goat_adaptation",
        title: "Mountain & Terrestrial Herbivore Adaptation",
        imagePath: "/class 6/Goat.png",
        fallbackImage: "Goat.png",
        summary: "Morphological adaptations enabling goats to climb rocky mountain terrain and withstand cold climates.",
        components: [
          {
            id: "horns",
            label: "Protective Horns",
            coords: [22, 6],
            labelPos: [15, -5],
            ncertDefinition: "Curved permanent keratin horns anchored on skull.",
            detailedExplanation: "Mountain goats have strong, curved horns anchored on their skull to defend themselves against predators like wolves and snow leopards.",
            examTip: "Horns grow continuously throughout life unlike deciduous antlers."
          },
          {
            id: "cloven_hooves",
            label: "Flexible Cloven Hooves",
            coords: [43, 92],
            labelPos: [43, 102],
            ncertDefinition: "Split hooves with soft rubbery inner pads.",
            detailedExplanation: "Split hooves with soft, rubbery inner pads give mountain goats a non-slip grip on steep, jagged, rocky mountain cliffs.",
            examTip: "Adaptation for agile climbing on high mountain cliffs."
          },
          {
            id: "fur_coat",
            label: "Insulating Woolly Coat",
            coords: [55, 35],
            labelPos: [65, 5],
            ncertDefinition: "Dense outer hair with soft under-fur layer.",
            detailedExplanation: "A thick coat of coarse outer hair and soft woolly under-fur traps body heat, keeping the goat warm during freezing mountain winters.",
            examTip: "Under-fur yields fine thermal wool like Pashmina."
          },
          {
            id: "incisors",
            label: "Grazing Teeth & Lips",
            coords: [13, 31],
            labelPos: [2, 35],
            ncertDefinition: "Sharp lower incisors meeting a hard upper dental pad.",
            detailedExplanation: "Sharp lower front teeth meet a tough pad on the upper jaw, letting the goat clip short mountain grass and thorny bushes easily.",
            examTip: "Herbivores lack upper incisors; use hard dental pad to shear grass."
          },
          {
            id: "udder",
            label: "Mammary Gland (Udder)",
            coords: [71, 62],
            labelPos: [100, 65],
            ncertDefinition: "Milk-secreting organ in female mammals.",
            detailedExplanation: "Female goats produce nutrient-rich milk in their udder to feed and nourish their young kids as they grow.",
            examTip: "Mammalian characteristic defining class Mammalia."
          }
        ]
      },
      {
        id: "frog_life_cycle",
        title: "Life Cycle of a Frog (Metamorphosis)",
        imagePath: "/class 6/Frog life.png",
        fallbackImage: "Frog life.png",
        summary: "Complete metamorphosis from aquatic egg and gill-breathing tadpole to air-breathing adult frog.",
        components: [
          {
            id: "egg_cluster",
            label: "Frogspawn (Egg Cluster)",
            coords: [51, 14],
            labelPos: [51, -5],
            ncertDefinition: "Jelly-coated floating clusters of fertilized eggs laid in freshwater.",
            detailedExplanation: "Frogs lay thousands of eggs (frogspawn) in fresh pond water, wrapped in a protective jelly layer that keeps them safe and moist.",
            examTip: "External fertilization occurs in water."
          },
          {
            id: "embryo",
            label: "Developing Embryo",
            coords: [77, 21],
            labelPos: [92, 15],
            ncertDefinition: "Early embryonic stage growing inside protective egg membrane.",
            detailedExplanation: "Inside each jelly egg, a tiny embryo grows, feeding on stored yolk until it hatches into a swimming larva.",
            examTip: "Nourished by yolk stored inside egg."
          },
          {
            id: "early_tadpole",
            label: "Aquatic Tadpole (Gills)",
            coords: [82, 45],
            labelPos: [100, 40],
            ncertDefinition: "Fish-like herbivorous larva with long tail and external gills.",
            detailedExplanation: "A newly hatched tadpole looks like a small fish with a long swimming tail and feather-like gills to breathe underwater.",
            examTip: "Tadpoles excrete ammonia (ammonotelic) like fish."
          },
          {
            id: "hindleg_tadpole",
            label: "Tadpole with Hind Legs",
            coords: [78, 73],
            labelPos: [90, 88],
            ncertDefinition: "Transition stage where hind legs sprout first.",
            detailedExplanation: "As the tadpole grows, two strong hind legs sprout first. Internal lungs begin forming to prepare it for breathing air on land.",
            examTip: "Metamorphosis is controlled by thyroid hormone (thyroxine)."
          },
          {
            id: "froglet",
            label: "Froglet (Four Legs & Tail)",
            coords: [52, 85],
            labelPos: [52, 102],
            ncertDefinition: "Young frog with 4 legs while tail is gradually reabsorbed.",
            detailedExplanation: "The froglet grows front legs while its tail is slowly absorbed back into its body for nutrients as its mouth widens.",
            examTip: "Tail is digested internally by lysosomal enzymes (autophagy)."
          },
          {
            id: "adult_frog",
            label: "Adult Air-Breathing Frog",
            coords: [20, 18],
            labelPos: [5, 10],
            ncertDefinition: "Tailless amphibious adult with lungs and webbed feet.",
            detailedExplanation: "The fully grown adult frog has no tail, strong jumping legs, and lungs. It can hop onto land and hunt insects.",
            examTip: "Adult frogs excrete urea (ureotelic) and respire via skin and lungs."
          }
        ]
      },
      {
        id: "water_cycle",
        title: "The Global Water Cycle",
        imagePath: "/class 6/Water cycle.png",
        fallbackImage: "Water cycle.png",
        summary: "Continuous circulation of water between Earth's surface and atmosphere driven by solar energy.",
        components: [
          {
            id: "evaporation",
            label: "Solar Evaporation",
            coords: [16, 40],
            labelPos: [0, 35],
            ncertDefinition: "Conversion of liquid surface water into invisible water vapor by solar heat.",
            detailedExplanation: "Heat from the sun warms water in oceans, lakes, and rivers, turning liquid water into invisible water vapor that rises into the sky.",
            examTip: "Primary driver of fresh water generation on Earth."
          },
          {
            id: "transpiration",
            label: "Plant Transpiration",
            coords: [45, 45],
            labelPos: [35, 30],
            ncertDefinition: "Evaporation of excess water from leaf stomata into air.",
            detailedExplanation: "Plants absorb water from soil through roots and release excess water vapor into the air through microscopic leaf pores (stomata).",
            examTip: "Forests contribute massively to atmospheric humidity via transpiration."
          },
          {
            id: "condensation",
            label: "Atmospheric Condensation",
            coords: [56, 10],
            labelPos: [56, -3],
            ncertDefinition: "Cooling of rising water vapor to form tiny water droplets (clouds).",
            detailedExplanation: "As warm water vapor rises into the cooler atmosphere, it cools down and clumps together around dust particles to form clouds.",
            examTip: "Requires microscopic dust particles (condensation nuclei)."
          },
          {
            id: "precipitation",
            label: "Precipitation (Rain / Snow)",
            coords: [86, 24],
            labelPos: [95, -5],
            ncertDefinition: "Falling of condensed water droplets as rain, snow, or hail.",
            detailedExplanation: "When water droplets inside clouds become too heavy to float in the air, they fall back to Earth as rain, snow, hail, or sleet.",
            examTip: "Occurs when cloud droplets become too heavy to remain suspended."
          },
          {
            id: "runoff",
            label: "Surface Runoff",
            coords: [64, 68],
            labelPos: [85, 102],
            ncertDefinition: "Flow of rainwater across land slopes into streams and rivers.",
            detailedExplanation: "Rainwater flows over land slopes into streams, rivers, and lakes, eventually flowing back into oceans to restart the cycle.",
            examTip: "Can cause soil erosion if land lacks vegetation cover."
          },
          {
            id: "collection",
            label: "Groundwater Collection",
            coords: [64, 90],
            labelPos: [64, 102],
            ncertDefinition: "Seepage of rainwater into soil forming underground aquifers.",
            detailedExplanation: "Some rainwater soaks deep into the ground (infiltration) to form underground water reserves (aquifers) that feed wells and springs.",
            examTip: "Process of water entering soil is called infiltration."
          }
        ]
      },
      {
        id: "photosynthesis_process",
        title: "Process of Photosynthesis in Plants",
        imagePath: "/Class 7/photosynthesis.png",
        fallbackImage: "photosynthesis.png",
        summary: "Autotrophic food production process in leaves converting CO₂ and water into glucose using light and chlorophyll.",
        components: [
          {
            id: "sunlight",
            label: "Solar Radiant Energy",
            coords: [15, 10],
            labelPos: [5, -5],
            ncertDefinition: "Light energy from the Sun absorbed by green chlorophyll.",
            detailedExplanation: "Sunlight brings radiant energy to green leaves. Chlorophyll captures this light to power the plant's food-making factory.",
            examTip: "Sunlight is the ultimate source of energy for all living organisms."
          },
          {
            id: "carbon_dioxide",
            label: "Carbon Dioxide (CO₂) Intake",
            coords: [8, 30],
            labelPos: [2, 45],
            ncertDefinition: "Atmospheric CO₂ gas entering leaf through stomatal pores.",
            detailedExplanation: "Carbon dioxide gas enters the leaf from the surrounding air through microscopic pores called stomata.",
            examTip: "Enters via stomata guarded by crescent-shaped guard cells."
          },
          {
            id: "water_roots",
            label: "Water & Mineral Transport",
            coords: [8, 85],
            labelPos: [2, 108],
            ncertDefinition: "Soil water absorbed by root hairs and conducted by xylem.",
            detailedExplanation: "Roots absorb water and minerals from the soil. Xylem tubes carry this water up through the stem to the leaves.",
            examTip: "Transported upward against gravity through xylem tissue."
          },
          {
            id: "chloroplast_leaf",
            label: "Chloroplast & Chlorophyll",
            coords: [65, 40],
            labelPos: [65, 5],
            ncertDefinition: "Green plastid organelle containing light-absorbing chlorophyll.",
            detailedExplanation: "Chloroplasts are green kitchen organelles inside leaf cells where light energy combines carbon dioxide and water to make food.",
            examTip: "Chlorophyll selectively absorbs red and blue light while reflecting green."
          },
          {
            id: "stomata_transpiration",
            label: "Stomata & Transpiration",
            coords: [72, 80],
            labelPos: [72, 100],
            ncertDefinition: "Microscopic pores on leaf surface enclosed by guard cells.",
            detailedExplanation: "Stomata are tiny openings guarded by crescent-shaped guard cells that open to let gases in/out and release excess water vapor.",
            examTip: "Guard cells swell (turgid) to open stomata and shrink (flaccid) to close."
          },
          {
            id: "oxygen_release",
            label: "Oxygen Gas (O₂) Byproduct",
            coords: [95, 38],
            labelPos: [98, 25],
            ncertDefinition: "Oxygen gas released into air during photolysis of water.",
            detailedExplanation: "During photosynthesis, water molecules split open, releasing fresh oxygen gas into the air for humans and animals to breathe!",
            examTip: "Oxygen released comes strictly from WATER (H₂O), NOT from CO₂."
          },
          {
            id: "glucose_synthesis",
            label: "Glucose / Starch Synthesis",
            coords: [95, 58],
            labelPos: [98, 75],
            ncertDefinition: "Simple sugar (C₆H₁₂O₆) synthesized and stored as insoluble starch.",
            detailedExplanation: "The plant makes simple sugar (glucose) for instant energy, then packs extra glucose into stored starch in leaves, roots, and fruits.",
            examTip: "Iodine solution turns blue-black in the presence of stored leaf starch."
          }
        ]
      },
      {
        id: "cow_ruminant_digestion",
        title: "Ruminant Digestion (Cow Stomach)",
        imagePath: "/Class 7/cows digestive system.png",
        fallbackImage: "cows digestive system.png",
        summary: "Specialized 4-chambered stomach in grass-eating mammals designed for cellulose fermentation and cud chewing.",
        components: [
          {
            id: "esophagus_mouth",
            label: "Mouth & Esophagus",
            coords: [15, 30],
            labelPos: [5, 60],
            ncertDefinition: "Ingestion of grass mixed quickly with saliva without thorough chewing.",
            detailedExplanation: "Cows swallow grass quickly with little chewing. The esophagus carries this unchewed grass straight into the first stomach chamber.",
            examTip: "Grass-eating animals swallow food quickly and store it in the rumen."
          },
          {
            id: "rumen",
            label: "Rumen (1st Chamber)",
            coords: [38, 43],
            labelPos: [30, -5],
            ncertDefinition: "First and largest stomach chamber hosting cellulose-digesting microbes.",
            detailedExplanation: "The rumen is the largest chamber filled with millions of helpful bacteria that break down tough plant fiber (cellulose) into cud.",
            examTip: "Symbiotic bacteria in rumen produce cellulase enzyme to digest cellulose."
          },
          {
            id: "reticulum",
            label: "Reticulum (2nd Chamber)",
            coords: [54, 45],
            labelPos: [44, 5],
            ncertDefinition: "Honeycomb-lined stomach sac.",
            detailedExplanation: "The honeycomb-lined reticulum forms small balls of cud and pushes them back up to the mouth for thorough re-chewing (rumination).",
            examTip: "Honeycomb appearance earns it the name 'reticulum'."
          },
          {
            id: "omasum",
            label: "Omasum (3rd Chamber)",
            coords: [62, 45],
            labelPos: [54, -5],
            ncertDefinition: "Chamber with leaf-like muscular folds.",
            detailedExplanation: "After the cow re-chews its cud, it swallows it into the omasum, which squeezes out and absorbs excess water.",
            examTip: "Parallel muscular folds resemble pages of a book."
          },
          {
            id: "abomasum",
            label: "Abomasum (True Stomach)",
            coords: [72, 48],
            labelPos: [68, 5],
            ncertDefinition: "Glandular fourth chamber secretes gastric juices.",
            detailedExplanation: "The abomasum is the true stomach. Gastric juices containing acid and pepsin enzymes break down proteins for nutrition.",
            examTip: "Equivalent to human stomach where chemical enzymatic digestion occurs."
          },
          {
            id: "small_intestine",
            label: "Small Intestine",
            coords: [78, 28],
            labelPos: [82, -5],
            ncertDefinition: "Long coiled tube receiving pancreatic and liver secretions.",
            detailedExplanation: "The long small intestine receives pancreatic and liver juices to complete digestion and absorb nutrients into the blood.",
            examTip: "Villi absorb amino acids, fatty acids, and simple sugars."
          },
          {
            id: "large_intestine",
            label: "Large Intestine & Caecum",
            coords: [88, 20],
            labelPos: [95, 5],
            ncertDefinition: "Large sac-like caecum between small and large intestine.",
            detailedExplanation: "The large intestine and caecum absorb remaining water and minerals, forming solid dung that is excreted.",
            examTip: "Caecum in ruminants is large and contains additional cellulose-digesting bacteria."
          }
        ]
      },
      {
        id: "bird_digestive_system",
        title: "Avian Digestive System (Pigeon)",
        imagePath: "/Class 7/bird digestive system.png",
        fallbackImage: "bird digestive system.png",
        summary: "Toothless bird digestive tract with crop storage, proventriculus, and muscular grinding gizzard.",
        components: [
          {
            id: "beak_mouth",
            label: "Beak & Mouth",
            coords: [15, 16],
            labelPos: [5, 0],
            ncertDefinition: "Toothless lightweight beak for seizing seeds.",
            detailedExplanation: "Birds have no teeth! Their lightweight beak picks up seeds and swallows them whole with saliva to keep their body light for flight.",
            examTip: "Lack of teeth reduces bird body weight for flight."
          },
          {
            id: "esophagus",
            label: "Esophagus",
            coords: [22, 28],
            labelPos: [0, 22],
            ncertDefinition: "Muscular tube connecting mouth to crop.",
            detailedExplanation: "The esophagus is a stretchy muscular tube that slides swallowed seeds down the bird's neck into storage.",
            examTip: "Expands easily to accommodate large seeds."
          },
          {
            id: "crop",
            label: "Crop (Storage Pouch)",
            coords: [26, 45],
            labelPos: [2, 45],
            ncertDefinition: "Expanded pouch of the lower esophagus.",
            detailedExplanation: "The crop is a storage pouch at the base of the neck that softens and moistens hard seeds before they enter the stomach.",
            examTip: "Pigeons produce 'crop milk' here to feed young chicks."
          },
          {
            id: "proventriculus",
            label: "Proventriculus (Glandular Stomach)",
            coords: [37, 45],
            labelPos: [42, 20],
            ncertDefinition: "Anterior glandular chamber of bird stomach.",
            detailedExplanation: "The proventriculus is the first stomach chamber that secretes strong digestive acid and enzymes onto the swallowed seeds.",
            examTip: "Corresponds to chemical gastric digestion in mammals."
          },
          {
            id: "gizzard",
            label: "Gizzard (Muscular Stomach)",
            coords: [45, 58],
            labelPos: [55, 27],
            ncertDefinition: "Thick muscular organ containing swallowed grit and small stones.",
            detailedExplanation: "Because birds lack teeth, the muscular gizzard contains tiny swallowed pebbles that grind and crush hard seeds into a smooth paste!",
            examTip: "Functions like teeth to grind food mechanically."
          },
          {
            id: "liver",
            label: "Liver",
            coords: [34, 60],
            labelPos: [20, 75],
            ncertDefinition: "Large reddish organ secreting bile juice.",
            detailedExplanation: "The liver secretes greenish bile juice that breaks down fats into tiny droplets for easy digestion.",
            examTip: "Bile is stored or released into duodenal loop."
          },
          {
            id: "pancreas",
            label: "Pancreas",
            coords: [48, 72],
            labelPos: [50, 85],
            ncertDefinition: "Glandular organ nestled in small intestine loop.",
            detailedExplanation: "The pancreas secretes digestive enzymes into the small intestine to break down starches, proteins, and fats.",
            examTip: "Produces amylase, trypsin, and lipase enzymes."
          },
          {
            id: "small_intestine",
            label: "Small Intestine",
            coords: [58, 64],
            labelPos: [65, 82],
            ncertDefinition: "Long coiled intestine for absorption.",
            detailedExplanation: "The small intestine absorbs digested nutrients through its inner lining into the bloodstream to power the bird's body.",
            examTip: "Villi increase surface area for maximum absorption."
          },
          {
            id: "large_intestine",
            label: "Large Intestine (Colon)",
            coords: [67, 60],
            labelPos: [78, 45],
            ncertDefinition: "Short intestine section absorbing water.",
            detailedExplanation: "The short large intestine quickly reabsorbs water to conserve hydration while keeping waste weight minimal for flying.",
            examTip: "Very short in birds to minimize waste retention weight."
          },
          {
            id: "cloaca",
            label: "Cloaca",
            coords: [75, 72],
            labelPos: [82, 85],
            ncertDefinition: "Terminal common chamber for digestive, excretory, and reproductive systems.",
            detailedExplanation: "The cloaca is the single exit chamber where digestive waste and white paste-like uric acid are eliminated together.",
            examTip: "Birds excrete uric acid paste to conserve body water."
          }
        ]
      }
    ]
  },


  // ─────────────────────────────────────────────────────────────────────────────
  // UNIT 4 — Plant Reproduction & Ecosystem Dynamics  (Class 8)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "unit_c8_1",
    title: "Class 8",
    grade: "Class 8",
    ncertChapter: "Chapter 7 & 8: Reproduction in Plants and Ecosystems",
    description: "Floral anatomy of Hibiscus and ecological food chains",
    topics: [
      {
        id: "hibiscus_flower_structure",
        title: "Anatomy of a Flower (Hibiscus)",
        imagePath: "/Class 8/Hibiscus.png",
        fallbackImage: "Hibiscus.png",
        summary: "Detailed reproductive anatomy of a complete bisexual flower detailing pistil, stamens, petals, and sepals.",
        components: [
          {
            id: "stigma",
            label: "Stigma (Female Apex)",
            coords: [51, 5],
            labelPos: [65, 2],
            ncertDefinition: "Sticky terminal lobes of the female pistil (carpel).",
            keyFunction: "Receives pollen grains during wind or insect pollination.",
            examTip: "Sticky surface traps pollen grains and stimulates pollen tube growth."
          },
          {
            id: "style",
            label: "Style (Pollen Corridor)",
            coords: [50, 35],
            labelPos: [95, 25],
            ncertDefinition: "Long red tubular column connecting stigma to ovary.",
            keyFunction: "Guides pollen tubes carrying male gametes down to ovary.",
            examTip: "In Hibiscus, filaments fuse around the style forming a stamina tube."
          },
          {
            id: "anther_stamen",
            label: "Anthers & Filaments (Stamens)",
            coords: [45, 21],
            labelPos: [20, 10],
            ncertDefinition: "Male reproductive organ (Androecium) with yellow anthers.",
            keyFunction: "Produces male microspores (pollen grains) containing male gametes.",
            examTip: "Anther + Filament = Stamen (Male reproductive unit)."
          },
          {
            id: "petals",
            label: "Petals (Corolla)",
            coords: [25, 45],
            labelPos: [0, 40],
            ncertDefinition: "Vibrantly colored red floral whorl.",
            keyFunction: "Attracts insect pollinators like bees and butterflies for cross-pollination.",
            examTip: "Petals often secrete sweet nectar at their base."
          },
          {
            id: "sepals",
            label: "Sepals (Calyx)",
            coords: [45, 68],
            labelPos: [30, 72],
            ncertDefinition: "Outer green leaf-like protective whorl.",
            keyFunction: "Protects inner floral parts during unopened flower bud stage.",
            examTip: "Calyx is the outermost whorl of a flower."
          },
          {
            id: "pedicel",
            label: "Pedicel & Receptacle",
            coords: [50, 85],
            labelPos: [75, 90],
            ncertDefinition: "Basal floral stalk holding flower upright.",
            keyFunction: "Supports all four floral whorls and connects flower to stem.",
            examTip: "Swollen tip of pedicel is called the thalamus or receptacle."
          }
        ]
      },
      {
        id: "ecosystem_food_chain",
        title: "Trophic Levels & Ecosystem Food Chain",
        imagePath: "/Class 8/Food chain.png",
        fallbackImage: "Food chain.png",
        summary: "Linear transfer of energy through producers, primary consumers, secondary consumers, tertiary consumers, and decomposers.",
        components: [
          {
            id: "producers",
            label: "Producers (Green Grass)",
            coords: [11, 60],
            labelPos: [2, 80],
            ncertDefinition: "Autotrophic green plants occupying 1st trophic level.",
            keyFunction: "Converts solar radiant energy into chemical energy (glucose) via photosynthesis.",
            examTip: "All food chains ALWAYS begin with green plant producers."
          },
          {
            id: "primary_consumer",
            label: "Primary Consumer (Grasshopper)",
            coords: [20, 23],
            labelPos: [10, 10],
            ncertDefinition: "Herbivorous insect occupying 2nd trophic level.",
            keyFunction: "Feeds directly on green producers to obtain energy.",
            examTip: "Herbivores are always primary consumers."
          },
          {
            id: "secondary_consumer",
            label: "Secondary Consumer (Frog)",
            coords: [45, 18],
            labelPos: [45, 0],
            ncertDefinition: "Carnivorous amphibian occupying 3rd trophic level.",
            keyFunction: "Preys upon herbivorous insects (primary consumers).",
            examTip: "First carnivore level in the food chain."
          },
          {
            id: "tertiary_consumer",
            label: "Tertiary Consumer (Snake)",
            coords: [72, 20],
            labelPos: [72, 0],
            ncertDefinition: "Carnivorous reptile occupying 4th trophic level.",
            keyFunction: "Feeds on secondary consumers (frogs).",
            examTip: "Higher-level carnivore in grassland ecosystems."
          },
          {
            id: "apex_predator",
            label: "Apex Predator (Hawk / Eagle)",
            coords: [84, 52],
            labelPos: [99, 40],
            ncertDefinition: "Top avian carnivore occupying highest trophic level.",
            keyFunction: "Preys on snakes and small mammals with no natural predators.",
            examTip: "Energy decreases at higher trophic levels (10% Law of Energy Transfer)."
          },
          {
            id: "decomposers",
            label: "Decomposers (Fungi & Earthworms)",
            coords: [48, 82],
            labelPos: [48, 102],
            ncertDefinition: "Saprophytic micro-organisms and detritivores.",
            keyFunction: "Breaks down dead organic matter, recycling minerals back to soil.",
            examTip: "Decomposers complete the nutrient cycle in ecosystems."
          }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // UNIT 5 — The Fundamental Unit of Life  (Class 9)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "unit1",
    title: "Class 9",
    grade: "Class 9",
    ncertChapter: "Chapter 5: The Fundamental Unit of Life",
    description: "Structure, cell organelles, cell division (Mitosis & Meiosis)",
    topics: [
      {
        id: "animal_cell",
        title: "Animal Cell Structure",
        imagePath: "/Biology/Class 9/AnimalCell_NoNames.png",
        fallbackImage: "AnimalCell_NoNames.png",
        summary: "Eukaryotic cell lacking cell wall and chloroplasts, enclosed by plasma membrane.",
        components: [
          {
            "id": "nucleus",
            "label": "Nucleus",
            "coords": [47, 22],
            "labelPos": [64, -2],
            "ncertDefinition": "Double-membraned organelle containing chromatin material and nucleolus. Known as the control center of the cell.",
            "keyFunction": "Directs cell growth, metabolism, and controls genetic transmission through DNA.",
            "examTip": "Differentiate between nucleoid in prokaryotes and nucleus in eukaryotes — a common CBSE question."
          },
          {
            "id": "nucleolus",
            "label": "Nucleolus",
            "coords": [40, 30],
            "labelPos": [74, 5],
            "ncertDefinition": "Small rounded body inside the nucleus containing RNA and proteins. Site of ribosome synthesis.",
            "keyFunction": "Synthesis of rRNA and assembly of ribosomes.",
            "examTip": "Always label nucleolus inside the nucleus and ribosomes in the cytoplasm — critical for CBSE diagrams."
          },
          {
            "id": "nuclear_envelope",
            "label": "Nuclear Envelope",
            "coords": [40, 13],
            "labelPos": [44, -2],
            "ncertDefinition": "Comprises two membranes with fluid-filled perinuclear space and nuclear pores.",
            "keyFunction": "Controls passage of macromolecules like RNA and proteins in and out of the nucleus.",
            "examTip": "Nuclear pores selectively transport proteins and RNA between the nucleoplasm and cytoplasm."
          },
          {
            "id": "rough_er",
            "label": "Rough ER",
            "coords": [20, 30],
            "labelPos": [14, 5],
            "ncertDefinition": "A network of membrane-bound tubules and sheets studded with ribosomes on its outer surface, continuous with the outer nuclear membrane.",
            "keyFunction": "Serves as the primary site for protein synthesis, folding, and intracellular transport.",
            "examTip": "Always contrast RER (has ribosomes, synthesizes proteins) with SER (lacks ribosomes, synthesizes lipids/steroids) — a high-yield CBSE comparison question."
          },
          {
            "id": "mitochondria",
            "label": "Mitochondria",
            "coords": [73, 20],
            "labelPos": [88, 12],
            "ncertDefinition": "Double-membraned organelle with outer smooth membrane and inner folded cristae. Contains its own circular DNA and ribosomes.",
            "keyFunction": "Powerhouse of the cell — generates cellular energy in the form of ATP through aerobic respiration.",
            "examTip": "Mitochondria and Chloroplasts are semi-autonomous because they have their own DNA and 70S ribosomes."
          },
          {
            "id": "smooth_er",
            "label": "Smooth ER",
            "coords": [19, 44],
            "labelPos": [2, 30],
            "ncertDefinition": "Tubular network of membranes without attached ribosomes.",
            "keyFunction": "Synthesizes lipids, phospholipids, and steroid hormones; detoxifies drugs and poisons in liver cells.",
            "examTip": "Membrane biogenesis uses lipids produced in the SER and proteins made in the RER."
          },
          {
            "id": "golgi_apparatus",
            "label": "Golgi Apparatus",
            "coords": [73, 58],
            "labelPos": [100, 70],
            "ncertDefinition": "System of flattened, stacked membrane-bound sacs (cisternae) discovered by Camillo Golgi.",
            "keyFunction": "Modifies, sorts, packages, and routes proteins/lipids from ER to targets or secretion.",
            "examTip": "Golgi apparatus is directly involved in the formation of lysosomes and acrosome of sperm."
          },
          {
            "id": "lysosome",
            "label": "Lysosome",
            "coords": [85, 30],
            "labelPos": [100, 40],
            "ncertDefinition": "Membrane-bound sacs filled with powerful hydrolytic enzymes synthesized by RER. Called 'Suicide Bags' of the cell.",
            "keyFunction": "Waste disposal system — digests foreign pathogens, cellular debris, and damaged organelles.",
            "examTip": "Hydrolytic enzymes work optimally in acidic pH maintained inside the lysosomal membrane."
          },
          {
            "id": "plasma_membrane",
            "label": "Plasma Membrane",
            "coords": [13, 75],
            "labelPos": [1, 71],
            "ncertDefinition": "Flexible outer boundary of the cell made of lipids and proteins. Selectively permeable.",
            "keyFunction": "Regulates entry and exit of molecules through osmosis, diffusion, and active transport.",
            "examTip": "Fluid Mosaic Model by Singer and Nicolson describes the dynamic phospholipid bilayer with embedded proteins."
          },
          {
            "id": "ribosomes",
            "label": "Ribosomes",
            "coords": [47, 71],
            "labelPos": [61, 100],
            "ncertDefinition": "Tiny non-membrane bound granules found freely in cytoplasm or attached to Rough ER.",
            "keyFunction": "Site of protein synthesis (translation) inside the cell.",
            "examTip": "Ribosomes are found in both prokaryotic (70S) and eukaryotic (80S) cells."
          },
          {
            "id": "cytoplasm",
            "label": "Cytoplasm",
            "coords": [35, 82],
            "labelPos": [18, 100],
            "ncertDefinition": "Fluid content inside the plasma membrane containing cytosol and various specialized cell organelles.",
            "keyFunction": "Medium for biochemical reactions, metabolic pathways (like glycolysis), and intracellular streaming.",
            "examTip": "Cytosol = liquid portion only; Cytoplasm = cytosol + all organelles (excluding nucleus)."
          },
          {
            "id": "centriole",
            "label": "Centriole",
            "coords": [66, 30],
            "labelPos": [100, 26],
            "ncertDefinition": "Cylindrical structure composed mainly of a protein called tubulin, arranged perpendicular to each other inside a centrosome.",
            "keyFunction": "Helps in the formation of spindle fibers that separate chromosomes during cell division.",
            "examTip": "Centrioles exhibit a 9+0 microtubule arrangement and are absent in most plant cells."
          }
        ]
      },
      {
        id: "plant_cell",
        title: "Plant Cell Structure",
        imagePath: "/Biology/Class 9/PlantCell_NN.png",
        fallbackImage: "PlantCell_NN.png",
        summary: "Eukaryotic plant cell with rigid cellulose cell wall, large vacuole, and plastids.",
        components: [
          {
            "id": "smooth_er",
            "label": "Smooth ER",
            "coords": [21, 28],
            "labelPos": [10, 23],
            "ncertDefinition": "Tubular network of membranes without attached ribosomes.",
            "keyFunction": "Synthesizes lipids, phospholipids, and steroid hormones; detoxifies drugs and poisons.",
            "examTip": "Membrane biogenesis uses lipids produced in the SER and proteins made in the RER."
          },
          {
            "id": "lysosome",
            "label": "Lysosome",
            "coords": [77, 16],
            "labelPos": [81, -2],
            "ncertDefinition": "Membrane-bound sacs filled with powerful hydrolytic enzymes synthesized by RER. Called 'Suicide Bags' of the cell.",
            "keyFunction": "Waste disposal system — digests foreign pathogens, cellular debris, and damaged organelles.",
            "examTip": "Hydrolytic enzymes work optimally in acidic pH maintained inside the lysosomal membrane."
          },
          {
            "id": "rough_er",
            "label": "Rough ER",
            "coords": [45, 22],
            "labelPos": [52, -2],
            "ncertDefinition": "A network of membrane-bound tubules and sheets studded with ribosomes on its outer surface, continuous with the outer nuclear membrane.",
            "keyFunction": "Serves as the primary site for protein synthesis, folding, and intracellular transport.",
            "examTip": "Always contrast RER (has ribosomes, synthesizes proteins) with SER (lacks ribosomes, synthesizes lipids/steroids) — a high-yield CBSE comparison question."
          },
          {
            "id": "chloroplast",
            "label": "Chloroplast",
            "coords": [66, 13],
            "labelPos": [64, -2],
            "ncertDefinition": "Double-membraned plastid containing chlorophyll pigments, thylakoids, and stroma.",
            "keyFunction": "Site of photosynthesis — converts solar energy into chemical energy (glucose).",
            "examTip": "Chloroplasts are semi-autonomous organelles containing their own 70S ribosomes and circular DNA."
          },
          {
            "id": "nucleus",
            "label": "Nucleus",
            "coords": [32, 23],
            "labelPos": [38, -2],
            "ncertDefinition": "Double-membraned organelle containing chromatin material and nucleolus. Known as the control center of the cell.",
            "keyFunction": "Directs cell growth, metabolism, and controls genetic transmission through DNA.",
            "examTip": "Differentiate between nucleoid in prokaryotes and nucleus in eukaryotes — a common CBSE question."
          },
          {
            "id": "golgi_apparatus",
            "label": "Golgi Apparatus",
            "coords": [35, 56],
            "labelPos": [1, 35],
            "ncertDefinition": "System of flattened, stacked membrane-bound sacs (cisternae) discovered by Camillo Golgi.",
            "keyFunction": "Modifies, sorts, packages, and routes proteins/lipids from ER to targets or secretion.",
            "examTip": "Golgi apparatus is directly involved in the formation of lysosomes and cell plate formation in plants."
          },
          {
            "id": "vacuole",
            "label": "Vacuole",
            "coords": [70, 55],
            "labelPos": [93, 55],
            "ncertDefinition": "Membrane-bound space in cytoplasm enclosed by a single membrane called tonoplast.",
            "keyFunction": "Stores water, sap, excretory products, and maintains turgidity/rigidity in plant cells.",
            "examTip": "Plant cells have a large central vacuole occupying 50–90% volume; animal vacuoles are small and temporary."
          },
          {
            "id": "nuclear_envelope",
            "label": "Nuclear Envelope",
            "coords": [29, 20],
            "labelPos": [22, -3],
            "ncertDefinition": "Comprises two membranes with fluid-filled perinuclear space and nuclear pores.",
            "keyFunction": "Controls passage of macromolecules like RNA and proteins in and out of the nucleus.",
            "examTip": "Nuclear pores selectively transport proteins and RNA between the nucleoplasm and cytoplasm."
          },
          {
            "id": "plasma_membrane",
            "label": "Plasma Membrane",
            "coords": [83, 24],
            "labelPos": [95, 35],
            "ncertDefinition": "Flexible outer boundary of the cell cytoplasm made of lipids and proteins. Selectively permeable.",
            "keyFunction": "Regulates entry and exit of molecules through osmosis, diffusion, and active transport.",
            "examTip": "In plant cells, the plasma membrane lies inside the rigid cell wall."
          },
          {
            "id": "adjacent_cell_wall",
            "label": "Adjacent Cell Wall",
            "coords": [83, 69],
            "labelPos": [95, 70],
            "ncertDefinition": "Cell wall structure belonging to the neighboring plant cell, joined via middle lamella.",
            "keyFunction": "Provides structural cohesion and connectivity between neighboring plant cells.",
            "examTip": "Plasmodesmata span through adjacent cell walls to connect the cytoplasm of neighboring cells."
          },
          {
            "id": "cell_wall",
            "label": "Cell Wall",
            "coords": [15, 52],
            "labelPos": [5, 56],
            "ncertDefinition": "Rigid, non-living outer layer composed mainly of cellulose surrounding the plasma membrane in plant cells.",
            "keyFunction": "Provides mechanical support, shape, protection, and prevents bursting in hypotonic solutions.",
            "examTip": "Cell wall is fully permeable, whereas the plasma membrane is selectively permeable."
          },
          {
            "id": "mitochondria",
            "label": "Mitochondria",
            "coords": [45, 72],
            "labelPos": [44, 98],
            "ncertDefinition": "Double-membraned organelle with outer smooth membrane and inner folded cristae. Contains its own circular DNA and ribosomes.",
            "keyFunction": "Powerhouse of the cell — generates cellular energy in the form of ATP through aerobic respiration.",
            "examTip": "Mitochondria and Chloroplasts are semi-autonomous because they have their own DNA and 70S ribosomes."
          },
          {
            "id": "ribosomes",
            "label": "Ribosomes",
            "coords": [51, 77],
            "labelPos": [60, 98],
            "ncertDefinition": "Tiny non-membrane bound granules found freely in cytoplasm or attached to Rough ER.",
            "keyFunction": "Site of protein synthesis (translation) inside the cell.",
            "examTip": "Ribosomes are found in both prokaryotic (70S) and eukaryotic (80S) cells."
          },
          {
            "id": "cytoplasm",
            "label": "Cytoplasm",
            "coords": [37, 71],
            "labelPos": [27, 95],
            "ncertDefinition": "Fluid content inside the plasma membrane containing cytosol and various specialized cell organelles.",
            "keyFunction": "Medium for biochemical reactions, metabolic pathways (like glycolysis), and intracellular streaming.",
            "examTip": "Cytosol = liquid portion only; Cytoplasm = cytosol + all organelles (excluding nucleus)."
          }
        ]
      },
      {
        id: "mitosis",
        title: "Mitosis — Equational Division",
        imagePath: "/Biology/Class 9/Mitosis.png",
        fallbackImage: "Mitosis.png",
        summary: "Somatic cell division producing two identical daughter cells (same chromosome number).",
        components: [
          {
            "id": "interphase",
            "label": "Interphase",
            "coords": [8.5, 10],
            "labelPos": [8.5, 10],
            "ncertDefinition": "Resting phase between cell divisions where cell grows, synthesizes proteins, and replicates DNA (S-phase).",
            "keyFunction": "Prepares the cell for mitosis by duplicating genetic material and organelles.",
            "examTip": "Interphase occupies more than 95% of the total duration of the cell cycle."
          },
          {
            "id": "prophase",
            "label": "Prophase",
            "coords": [26.5, 10],
            "labelPos": [26.5, 10],
            "ncertDefinition": "First stage of mitosis marked by initiation of chromatin condensation, dissolution of nuclear envelope, and spindle formation.",
            "keyFunction": "Condenses chromatin into distinct X-shaped chromosomes and disassembles nuclear structure.",
            "examTip": "Disappearance of Golgi complexes, ER, nucleolus, and nuclear envelope marks late prophase."
          },
          {
            "id": "metaphase",
            "label": "Metaphase",
            "coords": [43.5, 10],
            "labelPos": [43.5, 10],
            "ncertDefinition": "Stage where all sister chromatid pairs align at the cell equator forming the metaphase plate.",
            "keyFunction": "Spindle fibers attach to the kinetochores of sister chromatids to ensure accurate separation.",
            "examTip": "Morphology of chromosomes is most easily studied during Metaphase."
          },
          {
            "id": "anaphase",
            "label": "Anaphase",
            "coords": [60, 10],
            "labelPos": [60, 10],
            "ncertDefinition": "Centromeres split simultaneously and sister chromatids separate into daughter chromosomes moving to opposite poles.",
            "keyFunction": "Executes equal segregation of duplicated genetic material.",
            "examTip": "Chromosomes assume distinct V, L, J, or I shapes during Anaphase depending on centromere position."
          },
          {
            "id": "telophase",
            "label": "Telophase",
            "coords": [76.5, 10],
            "labelPos": [76.5, 10],
            "ncertDefinition": "Daughter chromosomes reach opposite poles, decondense back into chromatin, and nuclear envelopes reform.",
            "keyFunction": "Reassembles two distinct nuclei around separated sets of genetic material.",
            "examTip": "Telophase is essentially the reverse of Prophase (nucleolus, ER, and Golgi reform)."
          },
          {
            "id": "cytokinesis",
            "label": "Cytokinesis",
            "coords": [92, 10],
            "labelPos": [92, 10],
            "ncertDefinition": "Division of the cell's cytoplasm by a cleavage furrow (in animal cells) or cell plate (in plant cells).",
            "keyFunction": "Finalizes cell division to produce two identical diploid daughter cells.",
            "examTip": "In animal cells, cytokinesis occurs centripetally via a cell furrow; in plant cells, it occurs centrifugally via cell plate formation."
          }
        ]
      },
      {
        id: "meiosis_1",
        title: "Meiosis I — Reductional Division",
        imagePath: "/Biology/Class 9/Meiosis 1 No_Name.png",
        fallbackImage: "Meiosis 1 No_Name.png",
        summary: "First meiotic division separating homologous chromosome pairs into two haploid daughter cells.",
        components: [
          {
            "id": "prophase_1",
            "label": "Prophase I",
            "coords": [10, 10],
            "labelPos": [10, 10],
            "ncertDefinition": "Longest phase where homologous chromosomes pair up (synapsis) and non-sister chromatids exchange genetic material during crossing over.",
            "keyFunction": "Recombines maternal and paternal DNA to introduce genetic variation in gametes.",
            "examTip": "Divided into 5 sub-stages: Leptotene, Zygotene (synapsis), Pachytene (crossing over via recombinase), Diplotene (chiasmata), and Diakinesis."
          },
          {
            "id": "metaphase_1",
            "label": "Metaphase I",
            "coords": [30, 10],
            "labelPos": [30, 10],
            "ncertDefinition": "Bivalent (homologous) chromosome pairs align along the equatorial plate in two parallel double rows.",
            "keyFunction": "Aligns paired homologs so spindle fibers from opposite poles attach to their kinetochores.",
            "examTip": "Double metaphase plate forms in Metaphase I, whereas a single metaphase plate forms in Mitosis and Metaphase II."
          },
          {
            "id": "anaphase_1",
            "label": "Anaphase I",
            "coords": [51, 10],
            "labelPos": [51, 10],
            "ncertDefinition": "Homologous chromosomes separate and move toward opposite poles while sister chromatids remain attached at centromeres.",
            "keyFunction": "Reduces the chromosome number from diploid (2n) to haploid (n) — actual reductional division.",
            "examTip": "Anaphase I separates homologous chromosomes without centromere division; centromeres split only in Anaphase II and Mitotic Anaphase."
          },
          {
            "id": "telophase_1",
            "label": "Telophase I",
            "coords": [72, 10],
            "labelPos": [72, 10],
            "ncertDefinition": "Nuclear envelope and nucleolus reappear around haploid chromosome sets, followed by cytokinesis forming a dyad of cells.",
            "keyFunction": "Completes Meiosis I, yielding two haploid daughter cells.",
            "examTip": "The brief gap between Meiosis I and Meiosis II is called Interkinesis (no S-phase or DNA replication occurs during interkinesis)."
          },
          {
            "id": "cytokinesis",
            "label": "Cytokinesis",
            "coords": [91, 10],
            "labelPos": [91, 10],
            "ncertDefinition": "Cytokinesis in plants involves the formation of a cell plate across the equatorial plane, which develops into a new cell wall dividing the cytoplasm.",
            "keyFunction": "Cytokinesis in plants involves the formation of a cell plate across the equatorial plane, which develops into a new cell wall dividing the cytoplasm.",
            "examTip": "Plant cells form a cell plate while animal cells pinch inward at the cleavage furrow."
          }
        ]
      },
      {
        id: "meiosis_2",
        title: "Meiosis II — Equational Division",
        imagePath: "/Biology/Class 9/meiosis 2 no name.png",
        fallbackImage: "meiosis 2 no name.png",
        summary: "Second meiotic division separating sister chromatids to produce 4 non-identical haploid gametes.",
        components: [
          {
            "id": "prophase_2",
            "label": "Prophase II",
            "coords": [8.5, 0],
            "labelPos": [8.5, 0],
            "ncertDefinition": "Chromosomes re-condense in both haploid cells; nuclear envelope breaks down and spindle fibers form.",
            "keyFunction": "Prepares haploid cells for chromatid segregation.",
            "examTip": "Meiosis II resembles a normal mitotic division, but occurs in haploid (n) cells."
          },
          {
            "id": "metaphase_2",
            "label": "Metaphase II",
            "coords": [29, 0],
            "labelPos": [29, 0],
            "ncertDefinition": "Chromosomes align individually along the equatorial plate in both daughter cells.",
            "keyFunction": "Positions sister chromatids for equal division to opposite poles.",
            "examTip": "Microtubules/spindle fibers attach to the kinetochores of sister chromatids at this stage."
          },
          {
            "id": "anaphase_2",
            "label": "Anaphase II",
            "coords": [49.5, 0],
            "labelPos": [49.5, 0],
            "ncertDefinition": "Centromeres split simultaneously; sister chromatids separate into daughter chromosomes moving to opposite poles.",
            "keyFunction": "Separates sister chromatids into individual chromosomes.",
            "examTip": "Sister chromatids separate in Anaphase II (just like in Mitotic Anaphase), whereas homologous chromosomes separate in Anaphase I."
          },
          {
            "id": "telophase_2",
            "label": "Telophase II",
            "coords": [70, 0],
            "labelPos": [70, 0],
            "ncertDefinition": "Nuclear membranes reform around four daughter nuclei; cytokinesis completes to produce four haploid cells.",
            "keyFunction": "Finalizes production of four genetically distinct haploid gametes (sperm/egg).",
            "examTip": "Meiosis produces four non-identical haploid gametes due to crossing over (Pachytene) and independent assortment."
          },
          {
            "id": "gamete_formation",
            "label": "Gamete Formation",
            "coords": [90.5, 0],
            "labelPos": [90.5, 0],
            "ncertDefinition": "The final stage following Telophase II where cytokinesis divides the cytoplasm, resulting in a tetrad of four haploid microspores or functional gametes.",
            "keyFunction": "Produces four genetically distinct haploid (n) cells (sperm or egg) carrying unique recombinations of parental genes.",
            "examTip": "Meiosis results in 4 genetically non-identical haploid gametes due to crossing over in Pachytene and independent assortment in Metaphase I."
          }

        ]
      },
      {
        id: "plant_tissue",
        title: "Meristematic Tissues (Plant Growth)",
        imagePath: "/Biology/Class 9/Meristematic Tissues.png",
        fallbackImage: "Meristematic Tissue.png",
        summary: "Active dividing plant tissues categorized by location: Apical, Intercalary, and Lateral Meristems.",
        components: [
          {
            id: "apical_meristem",
            label: "Apical Meristem",
            coords: [17, 8],
            labelPos: [17, 8],
            ncertDefinition: "Meristematic tissue located at the growing tips of stems, shoots, and roots.",
            keyFunction: "Increases the overall length of the stem and root — Primary Growth.",
            examTip: "Apical Meristem = Growing Tips = Length growth (Primary Growth)."
          },
          {
            id: "intercalary_meristem",
            label: "Intercalary Meristem",
            coords: [45, 8],
            labelPos: [45, 8],
            ncertDefinition: "Meristematic tissue located at the base of leaves or internodes (e.g., in monocots and grasses).",
            keyFunction: "Allows rapid elongation of internodes and regrowth of grazed plant parts.",
            examTip: "Helps grass regrow rapidly after being grazed by herbivores."
          },
          {
            id: "lateral_meristem",
            label: "Lateral Meristem (Cambium)",
            coords: [82, 8],
            labelPos: [82, 8],
            ncertDefinition: "Meristematic tissue situated along the lateral sides of stems and roots.",
            keyFunction: "Increases the girth, diameter, and thickness of the stem and root — Secondary Growth.",
            examTip: "Girth/girth increase is driven strictly by Lateral Meristem (Vascular & Cork Cambium)."
          }
        ]
      },
      {
        id: "permanent_tissue",
        title: "Permanent Plant Tissues",
        imagePath: "/Biology/Class 9/permenent tissues.png",
        fallbackImage: "permenent tissues.png",
        summary: "Differentiated plant tissues: Simple (Parenchyma, Collenchyma, Sclerenchyma) and Complex (Xylem, Phloem).",
        components: [
          {
            id: "parenchyma",
            label: "Parenchyma",
            coords: [18, 1],
            labelPos: [18, 1],
            ncertDefinition: "Unspecialised living cells with thin cellulose walls and large intercellular spaces.",
            keyFunction: "Food storage, photosynthesis (Chlorenchyma), and buoyancy in aquatic plants (Aerenchyma).",
            examTip: "Aerenchyma in aquatic plants provides buoyancy to float."
          },
          {
            id: "collenchyma",
            label: "Collenchyma",
            coords: [50, 1],
            labelPos: [50, 1],
            ncertDefinition: "Living cells with pectin-thickened corners and minimal intercellular space.",
            keyFunction: "Provides mechanical flexibility and support allowing bending without breaking.",
            examTip: "Allows leaf stalks and tendrils to bend in wind without snapping."
          },
          {
            id: "sclerenchyma",
            label: "Sclerenchyma",
            coords: [79, 1],
            labelPos: [79, 1],
            ncertDefinition: "Dead cells with heavily lignified, thick walls and no internal space (lumen).",
            keyFunction: "Provides rigidity, hardness, and mechanical strength (e.g. husk of coconut).",
            examTip: "Cells are dead at maturity; lignin acts as natural cement."
          },
          {
            id: "xylem",
            label: "Xylem",
            coords: [18, 98],
            labelPos: [18, 98],
            ncertDefinition: "Complex tissue composed of tracheids, vessels, xylem parenchyma, and fibres.",
            keyFunction: "Unidirectional transport of water and dissolved minerals from roots upward to leaves.",
            examTip: "Xylem conduction is strictly unidirectional (upward)."
          },
          {
            id: "phloem",
            label: "Phloem",
            coords: [50, 98],
            labelPos: [50, 98],
            ncertDefinition: "Complex tissue composed of sieve tubes, companion cells, phloem parenchyma, and fibres.",
            keyFunction: "Bidirectional translocation of food (photosynthates) from leaves to all plant parts.",
            examTip: "Phloem translocation is bidirectional and requires ATP energy."
          },
          {
            "id": "vascular_bundle_section",
            "label": "Vascular Bundle / Root Tissues",
            "coords": [81, 98],
            "labelPos": [81, 98],
            "ncertDefinition": "Cross-sectional arrangement of primary tissues showing central xylem and phloem surrounded by cortex and epidermis.",
            "keyFunction": "Organizes water and nutrient transport routes while offering structural support to the root/stem core.",
            "examTip": "Radial arrangement (xylem and phloem on different radii) is characteristic of roots; collateral arrangement is seen in stems."
          }
        ]
      },
      {
        id: "epithelial_tissue",
        title: "Epithelial Tissues (Types & Structure)",
        imagePath: "/Biology/Class 9/Epilethial tissues.png",
        fallbackImage: "Epilethial tissues.png",
        summary: "Protective covering tissue lining body surfaces, cavities, and internal organs.",
        components: [
          {
            "id": "stratified_squamous_epithelium",
            "label": "Stratified Squamous Epithelium",
            "coords": [16, 1],
            "labelPos": [16, 1],
            "ncertDefinition": "Epithelial tissue composed of multiple layers of cells arranged in patterns to prevent wear and tear, with flattened cells at the free surface.",
            "keyFunction": "Provides mechanical protection against abrasion, physical stress, pathogen invasion, and water loss.",
            "examTip": "Found in the outer skin layer (keratinized) and lining of mouth/esophagus (non-keratinized) to withstand continuous wear and tear."
          },
          {
            "id": "ciliated_columnar_epithelium",
            "label": "Ciliated Columnar Epithelium",
            "coords": [50, 1],
            "labelPos": [50, 1],
            "ncertDefinition": "Single layer of tall, pillar-like cells featuring fine, hair-like protoplasmic extensions called cilia on their free apical border.",
            "keyFunction": "Rhythmic wave-like beating of cilia moves mucus, particles, or liquid in a single unified direction over the surface.",
            "examTip": "Commonly found lining the respiratory tract (sweeps mucus and trapped dust outward) and fallopian tubes (moves egg toward uterus)."
          },
          {
            "id": "glandular_epithelium",
            "label": "Glandular Epithelium",
            "coords": [84, 1],
            "labelPos": [84, 1],
            "ncertDefinition": "Specialized cuboidal or columnar epithelial tissue that folds inward (invaginates) to form uni- or multicellular glands.",
            "keyFunction": "Synthesizes, stores, and secretes metabolic products like digestive enzymes, sweat, saliva, mucus, and hormones.",
            "examTip": "Classified into exocrine (secretes via ducts) and endocrine (ductless glands releasing directly into bloodstream) glands."
          }
        ]
      },
      {
        id: "muscular_tissue",
        title: "Muscular Tissues (Striated, Smooth & Cardiac)",
        imagePath: "/Biology/Class 9/mascular tissues.png",
        fallbackImage: "mascular tissues.png",
        summary: "Contractile tissues responsible for body movement and internal propulsion.",
        components: [
          {
            id: "striated_muscle",
            label: "Striated (Skeletal) Muscle",
            coords: [17, 1],
            labelPos: [17, 1],
            ncertDefinition: "Long, cylindrical, unbranched, multinucleate fibres with light and dark striations.",
            keyFunction: "Voluntary body movement — attached to the skeleton under conscious control.",
            examTip: "Voluntary, multinucleate, unbranched, striated = Skeletal muscle."
          },
          {
            id: "smooth_muscle",
            label: "Smooth (Unstriated) Muscle",
            coords: [50, 1],
            labelPos: [50, 1],
            ncertDefinition: "Spindle-shaped (fusiform), uninucleate, unstriated involuntary muscle cells.",
            keyFunction: "Involuntary movements in stomach, intestine, blood vessels, and iris of the eye.",
            examTip: "Spindle-shaped cells with a single central nucleus and no striations."
          },
          {
            id: "cardiac_muscle",
            label: "Cardiac Muscle",
            coords: [83, 1],
            labelPos: [83, 1],
            ncertDefinition: "Cylindrical, branched, uninucleate involuntary cells found exclusively in the heart wall.",
            keyFunction: "Rhythmic contraction and relaxation throughout life without fatigue.",
            examTip: "Unique features: branched fibers connected by intercalated discs."
          }
        ]
      },
      {
        id: "connective_tissue_topic",
        title: "Connective Tissues (Matrix & Types)",
        imagePath: "/Biology/Class 9/Connective Tissues.png",
        fallbackImage: "Connective Tissues.png",
        summary: "Tissues with cells loosely spaced in an intercellular matrix: Blood, Bone, Cartilage, Areolar, Adipose.",
        components: [
          {
            id: "blood",
            label: "Blood (Fluid Matrix)",
            coords: [10.5, 1],
            labelPos: [10.5, 1],
            ncertDefinition: "Fluid connective tissue consisting of liquid plasma matrix carrying RBCs, WBCs, and platelets.",
            keyFunction: "Transports gases (O₂, CO₂), digested food, hormones, and excretory products.",
            examTip: "Blood matrix = Plasma (fluid); RBCs carry oxygen via hemoglobin."
          },
          {
            id: "bone",
            label: "Bone (Hard Matrix)",
            coords: [31, 1],
            labelPos: [30.5, 1],
            ncertDefinition: "Hard non-flexible tissue embedded in a solid matrix of calcium and phosphorus compounds.",
            keyFunction: "Forms skeletal framework, protects organs, and anchors skeletal muscles.",
            examTip: "Bone matrix is hard due to calcium phosphate salts."
          },
          {
            id: "cartilage",
            label: "Cartilage (Flexible Matrix)",
            coords: [50.5, 1],
            labelPos: [50.5, 1],
            ncertDefinition: "Flexible tissue with widely spaced cells in a matrix composed of proteins and sugars.",
            keyFunction: "Smoothens joint surfaces; present in nose tip, ear pinna, trachea, and larynx.",
            examTip: "Cartilage matrix contains proteins and sugars; flexible unlike bone."
          },
          {
            id: "areolar_tissue",
            label: "Areolar Tissue",
            coords: [70.5, 1],
            labelPos: [70.5, 1],
            ncertDefinition: "Loose connective tissue found between skin and muscles, around blood vessels and nerves.",
            keyFunction: "Fills space inside organs, supports internal organs, and aids tissue repair.",
            examTip: "Areolar tissue acts as packing tissue and helps repair damaged tissues."
          },
          {
            id: "adipose_tissue",
            label: "Adipose Tissue (Fat Storage)",
            coords: [90.5, 1],
            labelPos: [90.5, 1],
            ncertDefinition: "Fat-storing tissue located below the skin and between internal organs.",
            keyFunction: "Stores fat reserves and acts as a thermal insulator.",
            examTip: "Fat storage in adipocytes acts as a heat insulator."
          }
        ]
      },
      {
        id: "nervous_tissue",
        title: "Nervous Tissue Architecture",
        imagePath: "/Biology/Class 9/nervous Tissues.png",
        fallbackImage: "nervous Tissues.png",
        summary: "Specialized tissue composed of neurons and neuroglia for signal perception and conduction.",
        components: [
          {
            id: "cyton",
            label: "Cell Body (Cyton)",
            coords: [25, 35],
            labelPos: [10, 1],
            ncertDefinition: "Central cyton containing nucleus and cytoplasm with Nissl granules.",
            keyFunction: "Processes incoming nerve signals and maintains cell metabolism.",
            examTip: "Cyton contains the nucleus; dendrites branch out from the cyton."
          },
          {
            id: "dendrites",
            label: "Dendrites",
            coords: [30, 10],
            labelPos: [30, -2],
            ncertDefinition: "Short, highly branched protoplasmic processes extending from cell body.",
            keyFunction: "Receives stimuli and conducts electrical impulses toward the cyton.",
            examTip: "Nerve impulses enter the neuron at dendrite tips."
          },
          {
            id: "axon",
            label: "Axon",
            coords: [50, 60],
            labelPos: [40, 100],
            ncertDefinition: "Single long cylindrical process extending from cyton to terminal nerve endings.",
            keyFunction: "Transmits electrical nerve impulses away from cell body over long distances.",
            examTip: "Myelin sheath insulates axon to accelerate nerve impulse conduction."
          },
          {
            id: "synapse_ending",
            label: "Nerve Endings / Synapse",
            coords: [90, 70],
            labelPos: [90, 105],
            ncertDefinition: "Branched axon terminals releasing neurotransmitters across microscopic synaptic gaps.",
            keyFunction: "Converts electrical signals into chemical neurotransmitters across synapses.",
            examTip: "At synapse, electrical signals convert into chemical neurotransmitters."
          },
          {
            id: "nucleus",
            label: "Nucleus",
            coords: [26, 42],
            labelPos: [20, 95],
            ncertDefinition: "Large, prominent spherical structure situated centrally within the cell body (soma/cyton) of a neuron.",
            keyFunction: "Contains genetic material (DNA) and directs all cellular activities, protein synthesis, and metabolic functions of the neuron.",
            examTip: "Neurons do not undergo cell division (mitosis) because they lack functional centrioles, despite having a prominent nucleus."
          }
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // UNIT 7 — Life Processes  (Class 10)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "unit3",
    title: "Class 10",
    grade: "Class 10",
    ncertChapter: "Chapter 6: Life Processes",
    description: "Digestion, Respiration, Circulation (Heart), and Excretion (Nephron)",
    topics: [
      {
        id: "alimentary_canal",
        title: "Human Digestive System",
        imagePath: "/Biology/Class 10/Human Alimentary system.png",
        fallbackImage: "alimentary_canal.png",
        summary: "Continuous muscular tube from mouth to anus — ingestion, digestion, absorption, egestion.",
        components: [
          {
            "id": "tongue",
            "label": "Tongue",
            "coords": [37, 18],
            "labelPos": [10, 18],
            "ncertDefinition": "Muscular organ in the mouth that aids in tasting, mixing food with saliva, and swallowing.",
            "keyFunction": "Moves food during mastication and pushes the bolus into the pharynx.",
            "examTip": "Contains taste buds and assists in mechanical digestion and speech."
          },
          {
            "id": "buccal_cavity",
            "label": "Mouth (Buccal cavity)",
            "coords": [41, 16],
            "labelPos": [80, 16],
            "ncertDefinition": "Anterior opening of the alimentary canal containing teeth, tongue, and openings of salivary glands.",
            "keyFunction": "Site of ingestion, mechanical breaking of food, and initial chemical digestion of starch by salivary amylase.",
            "examTip": "Salivary amylase breaks down starch into maltose at an optimum pH of 6.8."
          },
          {
            "id": "esophagus",
            "label": "Oesophagus",
            "coords": [50, 26],
            "labelPos": [92, 26],
            "ncertDefinition": "A thin, long muscular tube that passes through the neck, thorax, and diaphragm, leading to the stomach.",
            "keyFunction": "Transports food from the pharynx to the stomach via wave-like peristaltic movements.",
            "examTip": "No major digestion occurs in the oesophagus; peristalsis pushes food downward regardless of gravity."
          },
          {
            "id": "diaphragm",
            "label": "Diaphragm",
            "coords": [39, 43],
            "labelPos": [1, 35],
            "ncertDefinition": "A dome-shaped muscular partition separating the thoracic cavity from the abdominal cavity.",
            "keyFunction": "Plays a fundamental role in breathing by contracting during inhalation and relaxing during exhalation.",
            "examTip": "The oesophagus pierces through the diaphragm to reach the stomach."
          },
          {
            "id": "gall_bladder",
            "label": "Gall bladder (stores bile)",
            "coords": [38, 54],
            "labelPos": [-10, 55],
            "ncertDefinition": "A small, pear-shaped muscular sac located under the liver that stores and concentrates bile juice.",
            "keyFunction": "Stores bile produced by the liver and releases it into the duodenum via the bile duct during fat digestion.",
            "examTip": "The gall bladder stores and concentrates bile, but does NOT produce it."
          },
          {
            "id": "bile_duct",
            "label": "Bile duct",
            "coords": [49, 52],
            "labelPos": [105, 58],
            "ncertDefinition": "A small tube-like structure formed by joining the hepatic duct and cystic duct that carries bile into the duodenum.",
            "keyFunction": "Transports bile juice from the liver and gall bladder to the small intestine for fat emulsification.",
            "examTip": "Joins with the pancreatic duct to form the hepato-pancreatic duct opening into the duodenum."
          },
          {
            "id": "liver",
            "label": "Liver",
            "coords": [38, 50],
            "labelPos": [-5, 45],
            "ncertDefinition": "The largest gland of the body located in the upper right side of the abdominal cavity, secreting bile juice.",
            "keyFunction": "Secretes bile that emulsifies fats and neutralizes the acidic chyme coming from the stomach.",
            "examTip": "Bile has bile salts, which break up fats, and bile pigments (bilirubin, biliverdin). It has NO digestive enzymes."
          },
          {
            "id": "stomach",
            "label": "Stomach",
            "coords": [60, 52],
            "labelPos": [100, 40],
            "ncertDefinition": "A J-shaped, muscular, distensible sac located in the upper left part of the abdominal cavity.",
            "keyFunction": "Churns food, secretes HCl, pepsin, and mucus to begin protein breakdown and kill ingested microbes.",
            "examTip": "HCl provides the acidic pH (~1.8) necessary for activating inactive pepsinogen into active pepsin."
          },
          {
            "id": "pancreas",
            "label": "Pancreas",
            "coords": [49, 60],
            "labelPos": [-10, 70],
            "ncertDefinition": "An elongated, compound (heterocrine) gland lying between the limbs of the U-shaped duodenum.",
            "keyFunction": "Secretes pancreatic juice containing trypsin, lipase, and amylase for digesting proteins, fats, and carbohydrates.",
            "examTip": "Exocrine portion secretes digestive enzymes, while the endocrine portion (Islets of Langerhans) secretes insulin and glucagon."
          },
          {
            "id": "small_intestine",
            "label": "Small intestine",
            "coords": [50, 70],
            "labelPos": [105, 70],
            "ncertDefinition": "Longest part of the alimentary canal divided into duodenum, jejunum, and ileum, featuring internal villi.",
            "keyFunction": "Site of complete digestion of food and maximum nutrient absorption into the bloodstream.",
            "examTip": "Villi and microvilli dramatically increase the surface area for efficient absorption."
          },
          {
            "id": "large_intestine",
            "label": "Large intestine (Colon)",
            "coords": [65, 79],
            "labelPos": [110, 78],
            "ncertDefinition": "A wider, shorter tube surrounding the small intestine, consisting of cecum, colon, and rectum.",
            "keyFunction": "Absorbs water and essential salts from undigested food material and forms solid waste (faeces).",
            "examTip": "No significant digestive activity takes place in the large intestine."
          },
          {
            "id": "appendix",
            "label": "Appendix",
            "coords": [38, 80],
            "labelPos": [-10, 82],
            "ncertDefinition": "A narrow, blind-ended finger-like tubular projection arising from the cecum.",
            "keyFunction": "Functions as a vestigial organ in humans with minor lymphoid immune roles.",
            "examTip": "Inflammation of the vermiform appendix leads to appendicitis, requiring surgical removal."
          },
          {
            "id": "anus",
            "label": "Anus",
            "coords": [50, 84],
            "labelPos": [105, 88],
            "ncertDefinition": "Terminal opening of the alimentary canal regulated by internal and external anal sphincters.",
            "keyFunction": "Controls egestion (elimination) of faecal matter from the body.",
            "examTip": "Exit of waste is regulated by anal sphincter muscles."
          }
        ]
      },
      {
        id: "respiratory_system",
        title: "Human Respiratory System",
        imagePath: "/Biology/respiratory.png",
        fallbackImage: "respiratory_system.png",
        summary: "Oxygen intake and CO₂ expulsion — featuring alveolar gas exchange.",
        components: [
          {
            "id": "nasal_passage",
            "label": "Nasal passage",
            "coords": [52, 21],
            "labelPos": [42, 17],
            "ncertDefinition": "Channel lined with fine hair and mucus-secreting cells through which air enters the body.",
            "keyFunction": "Filters, warms, and humidifies inhaled air before it reaches the lungs.",
            "examTip": "Fine hairs and mucus lining trap dust and pathogens to purify incoming air."
          },
          {
            "id": "mouth_cavity",
            "label": "Mouth cavity",
            "coords": [53, 25],
            "labelPos": [42, 25],
            "ncertDefinition": "Secondary pathway for air intake, situated below the nasal cavity.",
            "keyFunction": "Allows supplementary passage for air during rapid or heavy breathing.",
            "examTip": "Breathing through the mouth does not filter or warm air as effectively as the nasal passage."
          },
          {
            "id": "pharynx",
            "label": "Pharynx",
            "coords": [61, 30],
            "labelPos": [88, 21],
            "ncertDefinition": "Common passage for both air and food connecting the oral/nasal cavities to the larynx and esophagus.",
            "keyFunction": "Routes air to the trachea while preventing food entry into the airway via the epiglottis.",
            "examTip": "The epiglottis acts as a flap valve preventing food from entering the windpipe during swallowing."
          },
          {
            "id": "larynx",
            "label": "Larynx",
            "coords": [62, 35],
            "labelPos": [42, 37],
            "ncertDefinition": "Cartilaginous voice box connecting the pharynx to the trachea, containing vocal cords.",
            "keyFunction": "Produces sound via vocal cord vibration and protects the lower respiratory tract.",
            "examTip": "Prominent in human males as the Adam's apple during puberty."
          },
          {
            "id": "trachea",
            "label": "Trachea",
            "coords": [62, 38],
            "labelPos": [78, 30],
            "ncertDefinition": "Windpipe supported by C-shaped cartilaginous rings extending down to the thoracic cavity.",
            "keyFunction": "Serves as the main airway conducting air into the primary bronchi.",
            "examTip": "Cartilaginous rings prevent the trachea from collapsing when there is less air in it."
          },
          {
            "id": "rings_of_cartilage",
            "label": "Rings of cartilage",
            "coords": [63, 41],
            "labelPos": [86, 38],
            "ncertDefinition": "C-shaped structural rings of hyaline cartilage lining the tracheal wall.",
            "keyFunction": "Ensure that the air passage does not collapse under pressure fluctuations.",
            "examTip": "High-yield CBSE question: 'Why does the trachea not collapse when empty?' -> Presence of rings of cartilage."
          },
          {
            "id": "bronchi",
            "label": "Bronchi",
            "coords": [62, 58],
            "labelPos": [32, 44],
            "ncertDefinition": "Two main branches originating from the division of the trachea at the thoracic level entering each lung.",
            "keyFunction": "Conduct air directly into the left and right lungs.",
            "examTip": "The trachea divides into primary bronchi at the level of the 5th thoracic vertebra."
          },
          {
            "id": "bronchioles",
            "label": "Bronchioles",
            "coords": [53, 62],
            "labelPos": [30, 74],
            "ncertDefinition": "Finer sub-branches formed by repeated division of bronchi within the lungs.",
            "keyFunction": "Distribute air to the alveolar ducts and individual alveolar sacs.",
            "examTip": "Terminal bronchioles end in balloon-like structures called alveoli."
          },
          {
            "id": "lung",
            "label": "Lung",
            "coords": [70, 55],
            "labelPos": [96, 55],
            "ncertDefinition": "Pair of spongy, elastic respiratory organs enclosed within the thoracic cavity.",
            "keyFunction": "Primary site for pulmonary respiration and gas exchange between blood and air.",
            "examTip": "Enclosed by a double-layered pleural membrane with pleural fluid reducing friction."
          },
          {
            "id": "ribs",
            "label": "Ribs",
            "coords": [76, 69],
            "labelPos": [96, 66],
            "ncertDefinition": "Bony cage surrounding the thoracic cavity protecting the heart and lungs.",
            "keyFunction": "Move upward and outward during inhalation to increase thoracic volume.",
            "examTip": "Intercostal muscles between ribs contract during inhalation to expand the chest cavity."
          },
          {
            "id": "diaphragm",
            "label": "Diaphragm",
            "coords": [64, 79],
            "labelPos": [100, 88],
            "ncertDefinition": "Muscular, dome-shaped partition separating the thoracic cavity from the abdominal cavity.",
            "keyFunction": "Flattens during contraction to pull air into lungs (inhalation) and relaxes upward during exhalation.",
            "examTip": "Inhalation: Diaphragm contracts & flattens; Exhalation: Diaphragm relaxes & becomes dome-shaped."
          },
          {
            "id": "alveolar_sac",
            "label": "Alveolar sac",
            "coords": [52, 83],
            "labelPos": [30, 84],
            "ncertDefinition": "Clusters of thin-walled, balloon-like alveoli at the terminus of respiratory bronchioles.",
            "keyFunction": "Provides a massive surface area lined with capillary networks for efficient gas exchange.",
            "examTip": "Alveolar walls provide an extensive surface area (~80 m²) for gaseous diffusion."
          },
          {
            "id": "respiratory_bronchioles",
            "label": "Respiratory bronchioles",
            "coords": [25, 58],
            "labelPos": [20, 90],
            "ncertDefinition": "Microscopic passageways branching from terminal bronchioles that lead directly into alveolar ducts.",
            "keyFunction": "Route air into individual alveoli while allowing minimal gas exchange along their walls.",
            "examTip": "Marks the transition from the conducting zone to the respiratory zone of the lungs."
          },
          {
            "id": "alveoli",
            "label": "Alveoli",
            "coords": [10, 52],
            "labelPos": [1, 42],
            "ncertDefinition": "Tiny, thin-walled, sac-like structures surrounded by extensive capillary networks where gas exchange occurs.",
            "keyFunction": "Exchange oxygen into blood capillaries and receive carbon dioxide for removal.",
            "examTip": "Respiratory pigment hemoglobin binds to O₂ in alveolar capillaries due to high partial pressure of oxygen."
          }
        ]
      },
      {
        id: "heart",
        title: "Human Heart & Double Circulation",
        imagePath: "/Biology/Class 10/Human Heart.png",
        fallbackImage: "heart.png",
        summary: "Four-chambered heart driving systemic and pulmonary double circulation.",
        components: [
          {
            "id": "aorta",
            "label": "Aorta",
            "coords": [45, 1],
            "labelPos": [45, -3],
            "ncertDefinition": "The main and largest artery of the human body originating from the left ventricle.",
            "keyFunction": "Carries oxygen-rich blood under high pressure from the left ventricle to all body parts.",
            "examTip": "Aorta carries oxygenated blood to the body, while Pulmonary Artery carries deoxygenated blood to the lungs."
          },
          {
            "id": "vena_cava_upper",
            "label": "Vena Cava from upper body",
            "coords": [18, 13],
            "labelPos": [-10, 18],
            "ncertDefinition": "Large vein (Superior Vena Cava) collecting deoxygenated blood from the head, neck, arms, and upper chest.",
            "keyFunction": "Returns deoxygenated blood from the upper half of the body into the right atrium.",
            "examTip": "Veins generally carry deoxygenated blood and have valves to prevent backflow."
          },
          {
            "id": "pulmonary_arteries",
            "label": "Pulmonary arteries",
            "coords": [75, 25],
            "labelPos": [100, 18],
            "ncertDefinition": "Arteries arising from the right ventricle that divide into right and left branches going to the lungs.",
            "keyFunction": "Carries deoxygenated blood from the right ventricle to the lungs for oxygenation.",
            "examTip": "Pulmonary artery is the ONLY artery in the human body that carries deoxygenated blood."
          },
          {
            "id": "pulmonary_veins",
            "label": "Pulmonary veins",
            "coords": [80, 30],
            "labelPos": [100, 28],
            "ncertDefinition": "Veins carrying oxygenated blood from the lungs back to the left atrium of the heart.",
            "keyFunction": "Transports freshly oxygenated blood from the lungs into the left atrium.",
            "examTip": "Pulmonary vein is the ONLY vein in the human body that carries oxygenated blood."
          },
          {
            "id": "right_atrium",
            "label": "Right atrium",
            "coords": [20, 42],
            "labelPos": [-10, 38],
            "ncertDefinition": "Upper right chamber of the heart receiving deoxygenated blood from the body.",
            "keyFunction": "Relaxes to collect deoxygenated blood from the vena cavae and contracts to push it into the right ventricle.",
            "examTip": "Right side of the heart always handles deoxygenated blood; left side handles oxygenated blood."
          },
          {
            "id": "left_atrium",
            "label": "Left atrium",
            "coords": [64, 40],
            "labelPos": [100, 40],
            "ncertDefinition": "Upper left chamber of the heart receiving oxygenated blood from the lungs.",
            "keyFunction": "Relaxes to collect oxygen-rich blood from pulmonary veins and contracts to pump it into the left ventricle.",
            "examTip": "Thin-walled upper chambers (atria) receive blood; thick-walled lower chambers (ventricles) pump blood."
          },
          {
            "id": "vena_cava_lower",
            "label": "Vena Cava from lower body",
            "coords": [26, 92],
            "labelPos": [-10, 94],
            "ncertDefinition": "Large vein (Inferior Vena Cava) bringing deoxygenated blood from abdomen, legs, and lower organs.",
            "keyFunction": "Drains deoxygenated blood from lower body regions into the right atrium.",
            "examTip": "Both superior and inferior vena cava empty into the right atrium."
          },
          {
            "id": "right_ventricle",
            "label": "Right ventricle",
            "coords": [41, 68],
            "labelPos": [-10, 68],
            "ncertDefinition": "Lower muscular right chamber that receives blood from right atrium and pumps it to the lungs.",
            "keyFunction": "Pumps deoxygenated blood to the lungs via the pulmonary artery.",
            "examTip": "Has thinner muscular walls than the left ventricle because it only pumps blood to nearby lungs."
          },
          {
            "id": "left_ventricle",
            "label": "Left ventricle",
            "coords": [66, 70],
            "labelPos": [100, 70],
            "ncertDefinition": "Thick-walled lower left chamber that pumps oxygenated blood throughout the body.",
            "keyFunction": "Contracts powerfully to force oxygen-rich blood into the aorta for systemic circulation.",
            "examTip": "Left ventricle has the thickest muscular wall to generate maximum pressure for supplying the whole body."
          },
          {
            "id": "septum",
            "label": "Septum (dividing wall)",
            "coords": [60, 78],
            "labelPos": [66, 100],
            "ncertDefinition": "Thick muscular partition separating the right and left sides of the heart.",
            "keyFunction": "Prevents mixing of oxygenated (left) and deoxygenated (right) blood.",
            "examTip": "A complete four-chambered heart with a septum prevents mixing of oxygenated and deoxygenated blood, ensuring high metabolic efficiency in mammals/birds."
          }
        ]
      },
      {
        id: "excretory_system",
        title: "Excretory System & Nephron",
        imagePath: "/Biology/Class 10/Human Excretory system.png",
        fallbackImage: "excretory_system.png",
        summary: "Urinary system filtering nitrogenous wastes through functional nephron units.",
        components: [
          {
            "id": "left_renal_artery",
            "label": "Left renal artery",
            "coords": [54, 22],
            "labelPos": [98, 12],
            "ncertDefinition": "Branch arising from the abdominal aorta that carries oxygenated blood rich in nitrogenous wastes into the left kidney.",
            "keyFunction": "Supplies blood under pressure to the kidney for filtration by nephrons.",
            "examTip": "Renal artery brings oxygenated but unfiltered blood containing urea to the kidney."
          },
          {
            "id": "left_kidney",
            "label": "kidneys",
            "coords": [75, 25],
            "labelPos": [98, 30],
            "ncertDefinition": "Bean-shaped excretory organ located in the abdominal cavity on either side of the backbone.",
            "keyFunction": "Filters nitrogenous wastes (urea, uric acid) from blood to produce urine and regulates water-salt balance (osmoregulation).",
            "examTip": "Functional filtration units inside the kidney are called nephrons."
          },
          {
            "id": "right_renal_vein",
            "label": "Right renal vein",
            "coords": [35, 22],
            "labelPos": [18, 38],
            "ncertDefinition": "Blood vessel that drains filtered deoxygenated blood from the right kidney into the inferior vena cava.",
            "keyFunction": "Carries blood with much less urea away from the kidney, back towards the heart.",
            "examTip": "Renal vein carries the cleanest blood with the lowest concentration of urea."
          },
          {
            "id": "aorta",
            "label": "Aorta",
            "coords": [52, 38],
            "labelPos": [78, 38],
            "ncertDefinition": "Main systemic arterial trunk (abdominal aorta) carrying oxygenated blood down through the abdomen.",
            "keyFunction": "Branches into renal arteries to deliver blood to both kidneys for filtration.",
            "examTip": "Represented in red/orange in anatomical diagrams; supplies oxygenated blood to abdominal organs."
          },
          {
            "id": "left_ureter",
            "label": "Left ureter",
            "coords": [68, 52],
            "labelPos": [100, 48],
            "ncertDefinition": "A long, thin muscular tube extending from the hilum of the left kidney down to the urinary bladder.",
            "keyFunction": "Transports urine from the kidney to the urinary bladder via peristaltic movements.",
            "examTip": "Ureters push urine downward through peristalsis into the bladder."
          },
          {
            "id": "vena_cava",
            "label": "Vena cava",
            "coords": [44, 38],
            "labelPos": [18, 52],
            "ncertDefinition": "Large vein (Inferior Vena Cava) running parallel to the aorta in the abdominal cavity.",
            "keyFunction": "Receives purified deoxygenated blood from the renal veins and carries it back toward the heart.",
            "examTip": "Represented in blue in anatomical diagrams; drains the lower body and abdominal organs."
          },
          {
            "id": "urinary_bladder",
            "label": "Urinary bladder",
            "coords": [50, 75],
            "labelPos": [100, 71],
            "ncertDefinition": "A distensible, muscular sac located in the lower pelvic cavity that stores urine.",
            "keyFunction": "Stores urine temporarily under nervous control until it is excreted during micturition.",
            "examTip": "Because the bladder is under nervous control, we can usually control the urge to urinate."
          },
          {
            "id": "urethra",
            "label": "Urethra",
            "coords": [50, 90],
            "labelPos": [78, 81],
            "ncertDefinition": "Terminal muscular tube extending from the neck of the urinary bladder to the exterior of the body.",
            "keyFunction": "Acts as the duct through which urine is discharged out of the body from the bladder.",
            "examTip": "Release of urine through the urethra is regulated by a urethral sphincter muscle."
          }
        ]
      },
      {
        id: "neuron",
        title: "Structure of a Neuron",
        imagePath: "/Biology/nervous.png",
        fallbackImage: "neuron.png",
        summary: "Structural and functional unit of the nervous system — conducts electrical impulses.",
        components: [
          {
            "id": "nucleus",
            "label": "Nucleus",
            "coords": [25, 24],
            "labelPos": [26, 1],
            "ncertDefinition": "Large spherical structure located centrally in the cell body (cyton) of a neuron.",
            "keyFunction": "Directs cellular functions, protein synthesis, and metabolic activities of the neuron.",
            "examTip": "Neurons cannot divide because mature neurons lack functional centrioles, despite having a nucleus."
          },
          {
            "id": "cell_body",
            "label": "Cell body",
            "coords": [20, 22],
            "labelPos": [1, 31],
            "ncertDefinition": "Central part of a neuron containing cytoplasm, cell organelles, and a prominent nucleus.",
            "keyFunction": "Integrates incoming electrical signals from dendrites and maintains the neuron's health.",
            "examTip": "Also called Cyton or Soma; contains Nissl's granules involved in protein synthesis."
          },
          {
            "id": "dendrite",
            "label": "Dendrite",
            "coords": [36, 10],
            "labelPos": [50, 10],
            "ncertDefinition": "Short, branched cytoplasmic projections extending outward from the cell body.",
            "keyFunction": "Receives stimuli or chemical signals from other neurons or receptors and conducts electrical impulses toward the cell body.",
            "examTip": "Direction of nerve impulse: Dendrite → Cell Body → Axon → Axon Terminal."
          },
          {
            "id": "axon",
            "label": "Axon",
            "coords": [47, 24],
            "labelPos": [47, 34],
            "ncertDefinition": "A long, single cylindrical fiber extending from the cell body covered by a myelin sheath in insulated neurons.",
            "keyFunction": "Conducts electrical nerve impulses away from the cell body toward nerve endings.",
            "examTip": "Axoplasm carries action potentials rapidly; myelin sheath increases impulse transmission speed."
          },
          {
            "id": "nerve_ending",
            "label": "Nerve ending",
            "coords": [91, 32],
            "labelPos": [71, 36],
            "ncertDefinition": "Fine branched terminals at the end of an axon that terminate in synaptic knobs.",
            "keyFunction": "Converts electrical impulses into chemical signals by releasing neurotransmitters across synapses.",
            "examTip": "At the nerve ending, electrical signals trigger the release of chemicals like acetylcholine."
          },
          {
            "id": "axon_nmj",
            "label": "Axon",
            "coords": [20, 58],
            "labelPos": [1, 59],
            "ncertDefinition": "Terminal axon branch approaching a muscle fiber to establish functional communication.",
            "keyFunction": "Carries motor nerve impulses down to the neuromuscular junction.",
            "examTip": "Motor neurons carry signals from the central nervous system to effector organs like muscles."
          },
          {
            "id": "muscle_fibre",
            "label": "Muscle fibre",
            "coords": [10, 73],
            "labelPos": [-10, 73],
            "ncertDefinition": "Elongated contractile muscle cell responding to nervous stimulation.",
            "keyFunction": "Contracts upon receiving neurotransmitters from the motor neuron.",
            "examTip": "Binding of acetylcholine to muscle cell receptors triggers muscle contraction."
          },
          {
            "id": "capillary",
            "label": "Capillary",
            "coords": [27, 82],
            "labelPos": [10, 83],
            "ncertDefinition": "Microscopic blood vessel supplying oxygen and nutrients to neuromuscular tissues.",
            "keyFunction": "Delivers oxygen and glucose required for ATP production during muscle activity.",
            "examTip": "Ensures metabolic exchange for high energy demands of active muscles and nerves."
          },
          {
            "id": "neuromuscular_junction",
            "label": "Neuromuscular junction",
            "coords": [42, 66],
            "labelPos": [42, 52],
            "ncertDefinition": "The specialized microscopic gap/synapse between the terminal of a motor neuron and the sarcolemma of a muscle fiber.",
            "keyFunction": "Transmits nerve impulses from motor neurons to skeletal muscle cells to induce contraction.",
            "examTip": "A classic high-yield question: 'Where is the chemical neurotransmitter released to stimulate muscle movement?' -> Neuromuscular junction."
          },
          {
            "id": "mitochondrion",
            "label": "Mitochondrion",
            "coords": [91, 78],
            "labelPos": [80, 91],
            "ncertDefinition": "Double-membraned organelle concentrated abundantly inside presynaptic terminals and muscle fibers.",
            "keyFunction": "Provides ATP required for neurotransmitter synthesis, vesicle transport, and muscle contraction.",
            "examTip": "Abundant in nerve terminals due to high energy requirements for synaptic transmission."
          }
        ]
      },
      {
        id: "human_brain",
        title: "Human Brain Architecture",
        imagePath: "/Biology/Class 10/Human Brain.png",
        fallbackImage: "brain.png",
        summary: "Main coordinating centre divided into Forebrain, Midbrain, and Hindbrain.",
        components: [
          {
            "id": "fore_brain",
            "label": "Fore-Brain",
            "coords": [1, 35],
            "labelPos": [1, 35],
            "ncertDefinition": "The main thinking part of the brain, comprising the cerebrum, thalamus, and hypothalamus.",
            "keyFunction": "Controls voluntary actions, processing sensory information (hearing, smell, sight), memory, intelligence, and sensations of hunger.",
            "examTip": "Fore-brain has separate areas specialized for hearing, smell, sight, and memory."
          },
          {
            "id": "cerebrum",
            "label": "Cerebrum",
            "coords": [51, 23],
            "labelPos": [51, 1],
            "ncertDefinition": "The largest and most prominent part of the human brain with highly folded cortical surfaces.",
            "keyFunction": "Center of intelligence, memory, reasoning, emotion, speech, and voluntary motor control.",
            "examTip": "Cerebrum forms the major portion of the fore-brain and is divided into two cerebral hemispheres."
          },
          {
            "id": "cranium",
            "label": "Cranium (skull)",
            "coords": [68, 11],
            "labelPos": [70, 2],
            "ncertDefinition": "Bony box or skull structure enclosing and protecting the brain.",
            "keyFunction": "Provides hard mechanical protection to the delicate brain tissue along with cerebrospinal fluid.",
            "examTip": "The brain sits inside a fluid-filled balloon within the cranium to absorb mechanical shocks."
          },
          {
            "id": "mid_brain",
            "label": "Mid-brain",
            "coords": [48, 45],
            "labelPos": [96, 45],
            "ncertDefinition": "Central region connecting the fore-brain to the hind-brain.",
            "keyFunction": "Controls involuntary actions such as visual and auditory reflexes (like pupil size adjustment).",
            "examTip": "Connects the fore-brain to the hind-brain and controls involuntary reflex responses."
          },
          {
            "id": "hypothalamus",
            "label": "Hypothalamus",
            "coords": [42, 50],
            "labelPos": [10, 68],
            "ncertDefinition": "Basal region of the fore-brain located below the thalamus and connected to the pituitary gland.",
            "keyFunction": "Controls body temperature, urge for eating and drinking (satiety center), and regulates pituitary hormone secretion.",
            "examTip": "Contains the center for controlling hunger, thirst, and body temperature regulation."
          },
          {
            "id": "pituitary_gland",
            "label": "Pituitary gland",
            "coords": [35, 60],
            "labelPos": [20, 80],
            "ncertDefinition": "Small pea-sized master endocrine gland attached to the base of the hypothalamus.",
            "keyFunction": "Secretes growth hormone (GH) and various trophic hormones regulating other endocrine glands.",
            "examTip": "Known as the 'Master Gland' of the endocrine system."
          },
          {
            "id": "hind_brain",
            "label": "Hind-brain",
            "coords": [25, 90],
            "labelPos": [28, 90],
            "ncertDefinition": "Lower part of the brain consisting of three regions: Pons, Medulla, and Cerebellum.",
            "keyFunction": "Regulates vital involuntary actions (blood pressure, salivation, vomiting) and body posture/balance.",
            "examTip": "Composed of Pons, Medulla, and Cerebellum."
          },
          {
            "id": "pons",
            "label": "Pons",
            "coords": [48, 64],
            "labelPos": [40, 83],
            "ncertDefinition": "Part of the hind-brain situated above the medulla oblongata containing fiber tracts.",
            "keyFunction": "Regulates respiration rate and relays signals between different parts of the brain.",
            "examTip": "Contains the pneumotaxic center that moderates respiration functions."
          },
          {
            "id": "medulla",
            "label": "Medulla",
            "coords": [52, 72],
            "labelPos": [41, 88],
            "ncertDefinition": "Lowermost region of the brain stem continuing downward as the spinal cord.",
            "keyFunction": "Controls critical involuntary functions including blood pressure, salivation, vomiting, and swallowing reflexes.",
            "examTip": "High-yield question: 'Which part controls involuntary actions like blood pressure and salivation?' -> Medulla in hind-brain."
          },
          {
            "id": "cerebellum",
            "label": "Cerebellum",
            "coords": [62, 68],
            "labelPos": [41, 93],
            "ncertDefinition": "Highly folded part of the hind-brain lying behind the brain stem.",
            "keyFunction": "Coordinates precision of voluntary movements and maintains body posture, equilibrium, and balance.",
            "examTip": "Responsible for activities requiring balance like walking in a straight line, riding a bicycle, or picking up a pencil."
          },
          {
            "id": "spinal_cord",
            "label": "Spinal cord",
            "coords": [60, 88],
            "labelPos": [72, 92],
            "ncertDefinition": "Long cylindrical nerve bundle extending from the medulla down through the vertebral column.",
            "keyFunction": "Main center for reflex actions and conducts nerve impulses between body parts and the brain.",
            "examTip": "Spinal cord handles rapid involuntary reflex actions independent of conscious brain processing."
          }
        ]
      }
    ]
  },

];

/* Rewrite every bucket-relative `imagePath` into an absolute public URL once,
   at module load, so consumers can keep reading `topic.imagePath` directly.
   Upstream writes them with a leading slash (a public/ folder path); the bucket
   keys have none, so it is stripped here rather than in 90 registry entries. */
const bucketKey = (path) => labAssetUrl(String(path).replace(/^\/+/, ''));

/* Every class the labs serve (the drop covers Classes 6-10). Components ask
   for one class at a time with unitsForClass(), so a student only ever sees
   their own class's diagrams; see src/lib/labAccess.ts. */
const LAB_GRADES = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];

/* Upstream filed three Class 7 topics at the end of Unit 2 (Class 6), and
   there is no Unit 3: the unit numbers jump from 2 to 4. Their images sit in
   the drop's "Class 7" folder and they are NCERT Class 7 "Nutrition" topics,
   while the rest of Unit 2 is the Class 6 habitats chapter its grade and
   comment name. So they are moved into their own Class 7 unit here. The data
   above is left exactly as upstream wrote it. */
const CLASS_7_TOPIC_IDS = ['photosynthesis_process', 'cow_ruminant_digestion', 'bird_digestive_system'];

/* Each student sees a single class, so "Class 9" as every group's heading
   told them nothing. The unit names are upstream's own, from the comments
   above each unit. */
const UNIT_NAMES = {
  unit_c6_1: 'Food & Components of Food',
  unit_c6_2: 'Living Organisms & Their Habitats',
  unit_c7_1: 'Nutrition in Plants & Animals',
  unit_c8_1: 'Plant Reproduction & Ecosystems',
  unit1: 'The Fundamental Unit of Life',
  unit3: 'Life Processes',
};

/* Upstream keeps all of a class's diagrams in one unit. The tissues and the
   nervous system are chapters of their own in the book. */
const OWN_CHAPTER = {
  unit1: {
    id: 'unit1_tissues', title: 'Tissues', ncertChapter: 'Tissues', description: 'Plant and animal tissues',
    topicIds: ['plant_tissue', 'permanent_tissue', 'epithelial_tissue', 'muscular_tissue', 'connective_tissue_topic', 'nervous_tissue'],
  },
  unit3: {
    id: 'unit3_control', title: 'Control and Coordination', ncertChapter: 'Control and Coordination', description: 'The nervous system',
    topicIds: ['neuron', 'human_brain'],
  },
};

function regradeUnits(units) {
  return units.flatMap((unit) => {
    const own = OWN_CHAPTER[unit.id];
    if (own) {
      const { topicIds, ...rest } = own;
      return [
        { ...unit, ncertChapter: UNIT_NAMES[unit.id], topics: unit.topics.filter((t) => !topicIds.includes(t.id)) },
        { ...unit, ...rest, topics: unit.topics.filter((t) => topicIds.includes(t.id)) },
      ];
    }
    if (unit.id !== 'unit_c6_2') return [unit];
    const class6 = unit.topics.filter((t) => !CLASS_7_TOPIC_IDS.includes(t.id));
    const class7 = unit.topics.filter((t) => CLASS_7_TOPIC_IDS.includes(t.id));
    if (class7.length === 0) return [unit];
    return [
      { ...unit, topics: class6 },
      {
        id: 'unit_c7_1',
        title: 'Class 7',
        grade: 'Class 7',
        ncertChapter: 'Nutrition in Plants & Nutrition in Animals',
        description: 'Photosynthesis, and digestion in ruminants and birds',
        topics: class7,
      },
    ];
  });
}

export const BIOLOGY_UNITS = regradeUnits(BIOLOGY_UNITS_RAW)
  .filter((unit) => LAB_GRADES.includes(unit.grade))
  .map((unit) => ({
    ...unit,
    title: UNIT_NAMES[unit.id] ?? unit.title,
    topics: unit.topics.map((topic) => ({
      ...topic,
      imagePath: bucketKey(topic.imagePath),
    })),
  }));

/** The diagram units for one class, e.g. unitsForClass(7). */
export function unitsForClass(classNum) {
  return BIOLOGY_UNITS.filter((unit) => unit.grade === `Class ${classNum}`);
}

/** The first diagram a class opens on. */
export function firstTopicIdForClass(classNum) {
  return unitsForClass(classNum)[0]?.topics[0]?.id ?? null;
}

/** Utility: find a topic and attach its parent unit metadata. With a class,
 *  only that class's topics are searched, so another class's topic id finds
 *  nothing. */
export function getTopicById(topicId, classNum) {
  const units = classNum ? unitsForClass(classNum) : BIOLOGY_UNITS;
  for (const unit of units) {
    const topic = unit.topics.find((t) => t.id === topicId);
    if (topic) return { ...topic, unitTitle: unit.title, grade: unit.grade };
  }
  return null;
}
