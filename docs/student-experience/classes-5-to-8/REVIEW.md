# EduAI Classes 5–8: test report and improvement plan

For CBSE Classes 5 to 8, on PC, laptop and tablet. Written after the fixes below were made and tested.

## Where it stands

**Classes 5–8 now cover every chapter of the current NCERT English, Maths, EVS, Science and Social Science books. They are ready for a trial in one school. A subject teacher must check the questions before a full launch.**

| | Before | Now |
|---|---|---|
| Books followed | Older NCERT books | Current NCERT books |
| Chapters | 263, from the older books | 205, all with an activity |
| Activities | 263 | 228 (104 kept, 124 new) |
| Where the right answer was | B in 84% of choice questions | Mixed every time |

## Faults found and fixed

| No. | Where | Fault | Fix |
|---|---|---|---|
| 89 | Activities | All four classes followed the older NCERT books | Moved to the current books |
| 90 | Activities | The right answer was nearly always B, so always pressing B won stars | Choices are mixed every time |
| 91 | Activities | Pressing Enter could skip past the result | It checks once, then waits |
| 92 | Activities | The browser's Back button did not leave an activity | It goes back to the chapters |
| 93 | Activities | If stars could not load, every chapter showed zero stars | It says so, with Try again |
| 94 | Activities, Class 7 | "Try again" could make a sum with the wrong answer | Corrected and tested hundreds of times |
| 95 | Activities | "Try again" showed the old sum as the reason | Old reasons are removed |
| 96 | Activities | Some questions were wrong, such as 10:00 shown as an obtuse angle | Corrected |
| 97 | Activities, mostly Class 8 | History and civics had joke choices such as "Willy Wonka" | Written again |
| 98 | Activities, Classes 6 and 7 | Some typed answers needed an exact long sentence | Changed to choices or one word |
| 99 | Activities | A wrong typed answer could show a hint but not the answer | The answer always shows |
| 100 | Science Labs | A missing picture showed a developer's error and an upload box to students | A clear message, and the parts can still be studied |
| 101 | Science Labs | Every part had the same meaningless text | Removed |
| 102 | Notes, badges, avatar | Windows opened half off the screen | They open in the centre |
| 103 | Exams | A finished exam could show an empty card | It says "being graded" |
| 104 | Header | XP was old after a daily challenge | It updates |
| 105 | AI Doubt Tutor | It said "Something went wrong" when the AI was off | It says to try again in a moment |
| 106 | All student pages | Very small, pale text | At least 12 px, and darker |
| 107 | Activities | A chapter link opened with the chapter hidden under the header | It stops below the header |
| 108 | Past Papers | It offered subjects from other classes, such as ICT | Only the student's own subjects show |

## What was tested

- All 228 activities were played to the end in a real browser. Every right answer was marked right, and 3 stars were saved.
- A teacher made an exam, a Class 6 student took it, refreshed in the middle and submitted it. No answer was lost.
- Live class, raise hand, notes, avatar, badges, past papers, labs and the AI tutor's off message.
- Ten student pages at five screen sizes. Nothing was cut off.
- One class cannot open or save another class's activity.
- 256 automatic tests pass. Classes 9 and 10 still load without errors.

**Not tested:** real AI answers, because the AI is not running on my test computer, and lab pictures, because I don't have them.

## Still open

| No. | What | What it needs |
|---|---|---|
| 10 | Lab pictures are missing | Your `Virtual-LAB-master` picture folder |
| 33 | Notes, Daily Challenges, Badges, Past Papers, Tasks, Subjects and Streak have no menu link | You decide: add links or remove the pages |
| 109 | In about 45% of choice questions, the right answer is the longest one | Shorter right answers or longer wrong ones |
| 110 | AI Doubt Tutor and PDF Simulator are empty for a class until its books are uploaded | Upload the current books |

## How to improve it further

| Area | Do this | When |
|---|---|---|
| Content | A subject teacher checks the questions against the printed books | Before launch |
| Content | 20 or more questions per chapter. Most chapters have 8 to 10 now | Next |
| Content | Hindi and Sanskrit | Next |
| Content | Diagrams, maps and graphs inside questions | Next |
| Learning | Show teachers which questions the class gets wrong | Next |
| Learning | Bring back wrong questions after a few days | Later |
| Learning | Step-by-step solutions in Maths | Later |
| Learning | Physics and Chemistry activities in the labs. Classes 6–8 have Biology only, and Class 5 has no lab | Later |
| UI/UX | A "Next chapter" button when an activity ends | Next |
| UI/UX | A "Continue" card on home that opens the next chapter | Next |

## How to change questions

1. Newer questions are in `src/data/activities/books`, one file for each class. Each question is one line, with the right answer first.

```
Which planet is called the Red Planet? | Mars | Jupiter | Saturn | Neptune // Its soil has rusty iron.
? What is the next square number after 49? => 64 // 8 × 8.
```

2. Kept questions are in `src/data/activities/class5.ts` to `class8.ts`.
3. Run the tests. They stop you if a question is broken.

## Syllabus coverage

"2.1" means Part 2, Chapter 1.

### Class 5

**Maths: Maths Mela**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | We the Travellers – I | Lakhs & Crores Stories |
| 2 | Fractions | Equivalent Fractions |
| 3 | Angles as Turns | Angle Detective |
| 4 | We the Travellers – II | Odd, Even, Palindrome |
| 5 | Far and Near | Kilometres and Metres |
| 6 | The Dairy Farm | Multiply & Divide Stories |
| 7 | Shapes and Patterns | Same Area, Different Fence, Number Patterns |
| 8 | Weight and Capacity | Weight & Capacity |
| 9 | Coconut Farm | Division at the Farm |
| 10 | Symmetrical Designs | Mirror Lines |
| 11 | Grandmother’s Quilt | Fields & Fences |
| 12 | Racing Seconds | Seconds, Minutes, Hours |
| 13 | Animal Jumps | Factors & Multiples |
| 14 | Maps and Locations | Map Scale & Directions |
| 15 | Data Through Pictures | Read the Chart |

**EVS: Our Wondrous World**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | Water – The Essence of Life | Every Drop Counts, Float, Sink, Dissolve |
| 2 | Journey of a River | River Journey |
| 3 | The Mystery of Food | Journey of Food, Why Food Spoils |
| 4 | Our School – A Happy Place | Fair Play for All |
| 5 | Our Vibrant Country | Our Vibrant Country |
| 6 | Some Unique Places | Fort Features |
| 7 | Energy – How Things Work | Fuels that Finish |
| 8 | Clothes – How Things are Made | From Fibre to Clothes |
| 9 | Rhythms of Nature | Rhythms of Nature |
| 10 | Earth – Our Shared Home | Our Shared Home, How Seeds Travel, Life in Microgravity |

**English: Santoor**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | Papa’s Spectacles | Looking for Papa’s Spectacles, Tenses & Agreement |
| 2 | Gone with the Scooter | Gone with the Scooter |
| 3 | The Rainbow | Rainbow Words |
| 4 | The Wise Parrot | Words of a Wise Parrot, Word Relationships |
| 5 | The Frog | Frog Song |
| 6 | What a Tank! | What a Tank! |
| 7 | Gilli Danda | Gilli Danda |
| 8 | The Decision of the Panchayat | The Panchayat Decides |
| 9 | Vocation | People at Work |
| 10 | Glass Bangles | Glass Bangles |

### Class 6

**Maths: Ganita Prakash**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | Patterns in Mathematics | Number Patterns |
| 2 | Lines and Angles | Points, Lines & Shapes, Classify Shapes |
| 3 | Number Play | Rounding & Roman Numerals |
| 4 | Data Handling and Presentation | Pictographs & Bar Graphs |
| 5 | Prime Time | Divisibility, HCF & LCM |
| 6 | Perimeter and Area | Perimeter & Area |
| 7 | Fractions | Unlike Denominators |
| 8 | Playing with Constructions | Constructions |
| 9 | Symmetry | Lines of Symmetry |
| 10 | The Other Side of Zero | Positive & Negative |

**Science: Curiosity**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | The Wonderful World of Science | Thinking Like a Scientist |
| 2 | Diversity in the Living World | Herbs, Shrubs & Roots |
| 3 | Mindful Eating: A Path to a Healthy Body | Nutrients & Tests |
| 4 | Exploring Magnets | Poles & Attraction |
| 5 | Measurement of Length and Motion | Motion & SI Units |
| 6 | Materials Around Us | Sort the Materials |
| 7 | Temperature and its Measurement | Hot, Cold, How Much? |
| 8 | A Journey through States of Water | Water Cycle & Drought |
| 9 | Methods of Separation in Everyday Life | Choose the Method |
| 10 | Living Creatures: Exploring their Characteristics | Living Things & Habitats |
| 11 | Nature’s Treasures | What’s in Air? |
| 12 | Beyond Earth | Beyond Earth |

**Social Science: Exploring Society: India and Beyond**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | Locating Places on the Earth | Latitudes & Longitudes, Sketch, Plan & Scale |
| 2 | Oceans and Continents | Lithosphere to Biosphere |
| 3 | Landforms and Life | Mountains, Plateaus, Plains |
| 4 | Timeline and Sources of History | Manuscripts & Inscriptions |
| 5 | India, That Is Bharat | Names of India |
| 6 | The Beginnings of Indian Civilisation | Harappan Cities |
| 7 | India’s Cultural Roots | Buddha & Mahavira |
| 8 | Unity in Diversity, or ‘Many in the One’ | Unity in Diversity |
| 9 | Family and Community | Family and Community |
| 10 | Grassroots Democracy – Part 1: Governance | Why We Need Government, How Democracy Works |
| 11 | Grassroots Democracy – Part 2: Local Government in Rural Areas | Village Government |
| 12 | Grassroots Democracy – Part 3: Local Government in Urban Areas | Municipal Work |
| 13 | The Value of Work | The Value of Work |
| 14 | Economic Activities Around Us | Farm & Non-farm Work, Work in the City |

**English: Poorvi**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | A Bottle of Dew | Hard Work, Not Magic, Articles, Tenses, Prepositions |
| 2 | The Raven and the Fox | Do Not Trust Flattery |
| 3 | Rama to the Rescue | Outwitting a Thief |
| 4 | The Unlikely Best Friends | Unlikely Friends, Unseen Passage |
| 5 | A Friend’s Prayer | A Friend’s Prayer |
| 6 | The Chair | The Chair |
| 7 | Neem Baba | Neem Baba |
| 8 | What a Bird Thought | What a Bird Thought |
| 9 | Spices that Heal Us | Spices that Heal |
| 10 | Change of Heart | Change of Heart |
| 11 | The Winner | The Winner |
| 12 | Yoga – A Way of Life | Yoga: A Way of Life |
| 13 | Hamara Bharat – Incredible India! | Crafts of India, Notice & Diary |
| 14 | The Kites | The Kites |
| 15 | Ila Sachani: Embroidering Dreams with her Feet | Embroidering Dreams |

### Class 7

**Maths: Ganita Prakash**

| Ch. | Chapter | Activities |
|---|---|---|
| 1.1 | Large Numbers Around Us | Lakhs, Crores, Millions |
| 1.2 | Arithmetic Expressions | Brackets and Order |
| 1.3 | A Peek Beyond the Point | Fractions × Decimals |
| 1.4 | Expressions using Letter-Numbers | Terms & Like Terms |
| 1.5 | Parallel and Intersecting Lines | Parallel Lines & Transversals |
| 1.6 | Number Play | Parity and Puzzles |
| 1.7 | A Tale of Three Intersecting Lines | Triangle Angle Sum |
| 1.8 | Working with Fractions | Working with Fractions |
| 2.1 | Geometric Twins | SSS, SAS, ASA, RHS |
| 2.2 | Operations with Integers | Integer Stories |
| 2.3 | Finding Common Ground | HCF and LCM |
| 2.4 | Another Peek Beyond the Point | Decimals: Multiply and Divide |
| 2.5 | Connecting the Dots… | Mean, Mode, Bar Graphs |
| 2.6 | Constructions and Tilings | Construct Triangles |
| 2.7 | Finding the Unknown | Solve for the Unknown |

**Science: Curiosity**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | The Ever-Evolving World of Science | Science Keeps Growing |
| 2 | Exploring Substances: Acidic, Basic and Neutral | Indicators & Neutralisation |
| 3 | Electricity: Circuits and their Components | Heating & Magnetic Effects |
| 4 | The World of Metals and Non-metals | Metals and Non-metals |
| 5 | Changes Around Us: Physical and Chemical | Physical or Chemical? |
| 6 | Adolescence: A Stage of Growth and Change | Growing Up |
| 7 | Heat Transfer in Nature | Heat & Temperature |
| 8 | Measurement of Time and Motion | Speed, Distance, Time |
| 9 | Life Processes in Animals | From Ingestion to Egestion, Breathing & Energy, Blood, Heart & Xylem |
| 10 | Life Processes in Plants | Modes of Nutrition, Seeds & Vegetative Parts |
| 11 | Light: Shadows and Reflections | Mirrors & Lenses |
| 12 | Earth, Moon and the Sun | Earth, Moon and Sun |

**Social Science: Exploring Society: India and Beyond**

| Ch. | Chapter | Activities |
|---|---|---|
| 1.1 | Geographical Diversity of India | India’s Many Lands |
| 1.2 | Understanding the Weather | Reading the Weather |
| 1.3 | Climates of India | Climates of India |
| 1.4 | New Beginnings: Cities and States | Mahajanapadas |
| 1.5 | The Rise of Empires | The Rise of Empires |
| 1.6 | The Age of Reorganisation | After the Mauryas |
| 1.7 | The Gupta Era: An Age of Tireless Creativity | The Gupta Era |
| 1.8 | How the Land Becomes Sacred | Sacred Places |
| 1.9 | From the Rulers to the Ruled: Types of Governments | Types of Government |
| 1.10 | The Constitution of India: An Introduction | Our Constitution |
| 1.11 | From Barter to Money | From Barter to Money |
| 1.12 | Understanding Markets | Weekly, Neighbourhood, Mall |
| 2.1 | The Story of Indian Farming | Story of Indian Farming |
| 2.2 | India and Her Neighbours | India and Her Neighbours |
| 2.3 | Empires and Kingdoms: 6th to 10th Centuries | Cholas & New Dynasties |
| 2.4 | Turning Tides: 11th and 12th Centuries | 11th and 12th Centuries |
| 2.5 | India, a Home to Many | A Home to Many |
| 2.6 | The State, the Government and You | MLA, CM & Lists |
| 2.7 | Infrastructure: Engine of India’s Development | Roads, Rails and Ports |
| 2.8 | Banks and the Magic of Finance | Banks and Money |

**English: Poorvi**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | The Day the River Spoke | The Day the River Spoke, Voice & Clauses |
| 2 | Try Again | Try Again |
| 3 | Three Days to See | Three Days to See |
| 4 | Animals, Birds, and Dr. Dolittle | Talking with Animals |
| 5 | A Funny Man | A Funny Man |
| 6 | Say the Right Thing | Say the Right Thing |
| 7 | My Brother’s Great Invention | My Brother’s Great Invention |
| 8 | Paper Boats | Paper Boats |
| 9 | North, South, East, West | North, South, East, West |
| 10 | The Tunnel | The Tunnel |
| 11 | Travel | Travel |
| 12 | Conquering the Summit | Conquering the Summit |
| 13 | A Homage to Our Brave Soldiers | A Homage to Soldiers |
| 14 | My Dear Soldiers | My Dear Soldiers |
| 15 | Rani Abbakka | Rani Abbakka |

### Class 8

**Maths: Ganita Prakash**

| Ch. | Chapter | Activities |
|---|---|---|
| 1.1 | A Square and A Cube | Squares & Roots, Cubes & Cube Roots |
| 1.2 | Power Play | Standard Form |
| 1.3 | A Story of Numbers | How Numbers Were Written |
| 1.4 | Quadrilaterals | Parallelograms & Polygons |
| 1.5 | Number Play | Letters for Digits |
| 1.6 | We Distribute, Yet Things Multiply | Identities |
| 1.7 | Proportional Reasoning – 1 | Work & Speed |
| 2.1 | Fractions in Disguise | Compound Interest & Discount |
| 2.2 | The Baudhāyana–Pythagoras Theorem | Right Triangles |
| 2.3 | Proportional Reasoning – 2 | Scales, Ratios, Pie Charts |
| 2.4 | Exploring Some Geometric Themes | Views of Solids |
| 2.5 | Tales by Dots and Lines | Plot & Read Graphs |
| 2.6 | Algebra Play | Age & Digit Equations |
| 2.7 | Area | Surface Area & Volume |

**Science: Curiosity**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | Exploring the Investigative World of Science | Investigate Like a Scientist |
| 2 | The Invisible Living World: Beyond Our Naked Eye | Friends & Foes, The Unit of Life |
| 3 | Health: The Ultimate Treasure | Health: The Ultimate Treasure |
| 4 | Electricity: Magnetic and Heating Effects | Magnetic and Heating Effects |
| 5 | Exploring Forces | Contact & Non-contact Forces, Static, Sliding, Rolling |
| 6 | Pressure, Winds, Storms and Cyclones | Pressure and Storms |
| 7 | Particulate Nature of Matter | Particles of Matter |
| 8 | Nature of Matter: Elements, Compounds and Mixtures | Elements, Compounds, Mixtures |
| 9 | The Amazing World of Solutes, Solvents and Solutions | Solutes and Solutions |
| 10 | Light: Mirrors and Lenses | Mirrors and Lenses, Laws of Reflection & Eyes |
| 11 | Keeping Time with the Skies | Moon, Planets, Constellations |
| 12 | How Nature Works in Harmony | Biodiversity & Forests |
| 13 | Our Home: Earth, a Unique Life Sustaining Planet | Clean Air, Clean Water |

**Social Science: Exploring Society: India and Beyond**

| Ch. | Chapter | Activities |
|---|---|---|
| 1.1 | Natural Resources and Their Use | Natural Resources |
| 1.2 | Reshaping India’s Political Map | India’s Changing Map |
| 1.3 | The Rise of the Marathas | The Rise of the Marathas |
| 1.4 | The Colonial Era in India | The Colonial Era |
| 1.5 | Universal Franchise and India’s Electoral System | Elections in India |
| 1.6 | The Parliamentary System: Legislature and Executive | Parliament at Work |
| 1.7 | Factors of Production | Factors of Production |
| 2.1 | World Geography: Some Glimpses | World Geography |
| 2.2 | India’s Long Road to Independence | Road to Independence |
| 2.3 | A Journey Through Indian Architecture | Indian Architecture |
| 2.4 | The Role of the Judiciary in Our Society | The Role of Courts |
| 2.5 | Citizenship: Rights and Duties | Rights and Duties |
| 2.6 | Dynamics of Population | Population |
| 2.7 | India’s Urban Landscape | India’s Cities |
| 2.8 | Cultural Currents: 13th to 17th Centuries | Bhakti, Sufi and the Arts |

**English: Poorvi**

| Ch. | Chapter | Activities |
|---|---|---|
| 1 | The Wit that Won Hearts | The Wit that Won Hearts, Reported Speech & If-clauses |
| 2 | A Concrete Example | A Concrete Example |
| 3 | Wisdom Paves the Way | Wisdom Paves the Way |
| 4 | A Tale of Valour: Major Somnath Sharma and the Battle of Badgam | A Tale of Valour |
| 5 | Somebody’s Mother | Somebody’s Mother |
| 6 | Verghese Kurien – I Too Had A Dream | I Too Had a Dream |
| 7 | The Case of the Fifth Word | The Fifth Word |
| 8 | The Magic Brush of Dreams | The Magic Brush of Dreams |
| 9 | Spectacular Wonders | Spectacular Wonders |
| 10 | The Cherry Tree | The Cherry Tree |
| 11 | Harvest Hymn | Harvest Hymn |
| 12 | Waiting for the Rain | Waiting for the Rain |
| 13 | Feathered Friend | Feathered Friend |
| 14 | Magnifying Glass | Magnifying Glass |
| 15 | Bibha Chowdhuri: The Beam of Light that Lit the Path for Women in Indian Science | Bibha Chowdhuri |

## Sources

NCERT's own website would not open for me. Chapter names come from Tiwari Academy, so **please check them against the printed books**. I could not find topic details for many Science, Social Science and English chapters, so check those first.

[Class 5](https://www.tiwariacademy.com/ncert-solutions/class-5/), [Class 6](https://www.tiwariacademy.com/ncert-solutions/class-6/), [Class 7](https://www.tiwariacademy.com/ncert-solutions/class-7/), [Class 8](https://www.tiwariacademy.com/ncert-solutions/class-8/)
