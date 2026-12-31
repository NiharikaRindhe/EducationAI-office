/**
 * Maths chapters, Classes 1–4 (Joyful Mathematics 1–2, Maths Mela 3–4).
 *
 * `keep` lists games that already exist and now sit under this chapter.
 * `games` are new. `of` is a list of question kinds that take turns; the kinds
 * are in src/routes/batch1/questMaths.ts. `qs` is a list of written questions
 * in the same format as class-1-4-english.mjs.
 */
const ROLL = `
Which one can roll? | ⚽ ball | 📦 box | 📖 book // A ball is round, so it rolls.
Which one can roll? | 🍊 orange | 🧱 brick | 📕 book // An orange is round.
Which one will slide, not roll? | 📖 book | ⚽ ball | 🍊 orange // A book is flat.
Which one is long? | 🐍 snake | 🐞 beetle | 🥚 egg // A snake is long.
Which one is long? | 📏 ruler | ⚽ ball | 🍎 apple // A ruler is long.
Which one is round? | 🪙 coin | 📏 ruler | ✏️ pencil // A coin is round.
Which one is round? | 🍪 biscuit | 📖 book | 🚪 door // This biscuit is round.
Which one can you stack easily? | 📦 boxes | ⚽ balls | 🥚 eggs // Flat sides sit still.`;

const HEAVY = `
Which one is heavier? | 🐘 elephant | 🐜 ant | 🐇 rabbit // An elephant is very heavy.
Which one is lighter? | 🪶 feather | 🧱 brick | 📖 book // A feather weighs very little.
Which one is heavier? | 🧱 brick | 🍃 leaf | 🧦 sock // A brick is heavy.
Which one is lighter? | 🎈 balloon | 🪨 stone | 🍉 watermelon // A balloon is full of air.
Which side of a balance goes down? | the heavier side | the lighter side | no side // Heavy pushes down.
Which holds less water? | 🥄 spoon | 🪣 bucket | 🫙 jar // A spoon is small.
Which one is taller? | 🦒 giraffe | 🐐 goat | 🐇 rabbit // A giraffe has a long neck.
Which can we use to measure a table? | hand spans | glasses of water | songs // Count the hand spans.`;

const SEASON = `
In which season do we eat mangoes? | ☀️ summer | ❄️ winter | 🌧️ rainy season // Mangoes ripen in summer.
In which season do we wear sweaters? | ❄️ winter | ☀️ summer | 🌧️ rainy season // Winter is cold.
When do we need an umbrella most? | 🌧️ rainy season | ❄️ winter | 🌸 spring // It rains a lot then.
How many days are in a week? | 7 | 5 | 10 // Monday to Sunday.
How many months are in a year? | 12 | 10 | 7 // January to December.
Which month comes first in the year? | January | March | December // The year starts in January.
Which is the last month of the year? | December | November | January // The year ends in December.
In which month is Independence Day? | August | January | October // 15 August.`;

const LENGTH3 = `
Which would you use to measure a pencil? | centimetre scale | litre jug | weighing balance | clock // Short things are measured in centimetres.
About how long is a new pencil? | 18 cm | 18 m | 2 cm | 100 cm // A pencil fits on a 30 cm scale.
About how tall is a door? | 2 m | 2 cm | 20 m | 200 m // A door is a little taller than a grown-up.
Which is the longest? | 1 m | 90 cm | 50 cm | 99 cm // 1 m is 100 cm.
How long is a big classroom scale? | 30 cm | 3 cm | 300 cm | 30 m // Most scales show 0 to 30.
Why do two people get different answers with hand spans? | Hands are different sizes. | Tables change. | Counting is wrong. | Scales are longer. // That is why we use centimetres.
From where on the scale do we start measuring? | 0 | 1 | 5 | 10 // Put the end of the object at 0.
Which is shorter than 1 metre? | a spoon | a bus | a tree | a road // A spoon is only a few centimetres.`;

const POUR3 = `
Which one holds about 1 litre? | a water bottle | a spoon | a bucket | a bathtub // Many bottles hold one litre.
Which is the heaviest? | 5 kg of rice | 1 kg of salt | 500 g of sugar | 100 g of tea // 5 kg is the most.
Half a litre is the same as… | 500 mL | 50 mL | 5 mL | 5000 mL // 1 litre is 1000 mL.
Which would you weigh in grams? | a biscuit packet | a cow | a car | a sack of rice // Light things are weighed in grams.
Which would you weigh in kilograms? | a sack of wheat | a pencil | a leaf | a coin // Heavy things are weighed in kilograms.
A bucket holds 10 litres. A jug holds 2 litres. How many jugs fill the bucket? | 5 | 2 | 8 | 20 // 2 + 2 + 2 + 2 + 2 = 10.
1 kg of cotton and 1 kg of iron. Which is heavier? | both weigh the same | iron | cotton | cannot say // Each one is 1 kg.
4 glasses fill 1 litre. How many glasses fill 2 litres? | 8 | 4 | 6 | 2 // 4 and 4 make 8.
Which unit do we use for milk? | litre | metre | kilogram | hour // We measure liquids in litres.`;

export const HALVES = `
A roti is cut into 2 equal pieces. Each piece is a… | half | quarter | third | whole // Two equal parts are halves.
A paratha is cut into 4 equal pieces. Each piece is a… | quarter | half | third | whole // Four equal parts are quarters.
How many quarters make a whole? | 4 | 2 | 3 | 8 // Quarter means one of four.
How many halves make a whole? | 2 | 4 | 3 | 1 // Two halves fit together.
How many quarters make a half? | 2 | 4 | 1 | 3 // Two quarters are the same as a half.
Half of 8 ladoos is… | 4 | 2 | 6 | 16 // 4 and 4 make 8.
A quarter of 8 ladoos is… | 2 | 4 | 6 | 1 // 2 + 2 + 2 + 2 = 8.
Which is bigger? | half a pizza | a quarter of the same pizza | both are the same | cannot say // Fewer equal pieces means bigger pieces.
A cake is cut into 2 pieces. One is bigger. Are they halves? | No, halves must be equal | Yes | Only the big one | Only the small one // Halves are always the same size.
Three quarters are eaten. How much is left? | one quarter | one half | three quarters | nothing // 4 quarters take away 3 leaves 1.`;

const CIRCLE = `
The middle point of a circle is its… | centre | edge | corner | side // Every point on the circle is equally far from it.
A line from the centre to the edge of a circle is the… | radius | diameter | corner | face // Radius goes half-way across.
A line right across a circle through the centre is the… | diameter | radius | edge | side // Diameter goes all the way across.
The radius is 4 cm. The diameter is… | 8 cm | 4 cm | 2 cm | 16 cm // Diameter is two times the radius.
The diameter is 10 cm. The radius is… | 5 cm | 10 cm | 20 cm | 2 cm // Radius is half of the diameter.
What shape is each face of a cube? | square | circle | triangle | oval // All six faces are squares.
What shape is the flat face of a tin can? | circle | square | triangle | rectangle // Its top and bottom are circles.
How many corners does a circle have? | 0 | 1 | 2 | 4 // A circle has no corners.`;

const VIEWS = `
From the top, a round bucket looks like a… | circle | square | triangle | rectangle // You see only the round rim.
From the top, a table with a square top looks like a… | square | circle | triangle | cone // You do not see the legs.
From the side, a glass looks most like a… | rectangle | circle | star | square with a hole // You see its height.
From the top, a cone looks like a… | circle | triangle | square | rectangle // You see the round base.
You face north and turn right. Now you face… | east | west | south | north // North, east, south, west.
You face east and turn right. Now you face… | south | north | west | east // After east comes south.
You face south. What is behind you? | north | east | west | south // North is opposite south.
On a grid, move 3 steps right and 2 steps up. How many steps in all? | 5 | 6 | 1 | 32 // 3 + 2 = 5.
A map shows a place from… | the top | the side | below | inside // It is a bird's-eye view.
Your left hand is to the west. You are facing… | north | south | east | west // Facing north, west is on the left.`;

const WEIGH4 = `
Which is the same as 1 kg? | 1000 g | 100 g | 10 g | 500 g // Kilo means a thousand.
250 g + 250 g = ? | 500 g | 250 g | 1 kg | 50 g // Two quarters make a half.
How many 250 mL cups fill a 1 litre bottle? | 4 | 2 | 5 | 10 // 250 + 250 + 250 + 250 = 1000.
How many 500 g packets make 3 kg? | 6 | 3 | 5 | 15 // Two packets make 1 kg.
Which is the heaviest? | 2 kg | 1900 g | 1 kg 500 g | 999 g // 2 kg is 2000 g.
Which is the best guess for a full school bag? | 4 kg | 4 g | 400 kg | 40 g // A bag is a few kilograms.
Which is the best guess for a teaspoon of water? | 5 mL | 5 L | 500 mL | 50 L // A teaspoon is very small.
A jar has 750 mL of juice. You drink 250 mL. How much is left? | 500 mL | 1000 mL | 250 mL | 400 mL // 750 − 250 = 500.`;

const SYMM4 = `
How many lines of symmetry does a square have? | 4 | 2 | 1 | 0 // Two straight and two slanting.
How many lines of symmetry does a rectangle have? | 2 | 4 | 1 | 0 // One up-down, one across.
Which shape can be folded in half in any direction through its centre? | circle | square | rectangle | triangle // A circle has endless lines.
In a mirror, your right hand looks like your… | left hand | right foot | left ear | right ear // A mirror swaps left and right.
Which one looks the same on both sides? | 🦋 butterfly | ✋ one hand | 👟 one shoe | 🔑 key // Its wings match.
A line that cuts a shape into two matching halves is a line of… | symmetry | sight | travel | writing // Both halves fit on each other.
How many lines of symmetry does the letter H have? | 2 | 1 | 0 | 4 // One up-down, one across.
Half of a rangoli is drawn. The other half should be… | its mirror image | bigger | upside down | a new design // Both sides must match.`;

export const MATHS = {
  1: [
    { title: 'Finding the Furry Cat!', games: [{ name: 'Where Is the Cat?', icon: '🐱', of: [{ generator: 'position' }] , rounds: 4 }] },
    { title: 'What is Long? What is Round?', games: [{ name: 'Roll or Slide?', icon: '⚽', of: [{ generator: 'picture-quiz', qs: ROLL }, { generator: 'picture-quiz', qs: ROLL }, { generator: 'shape-name', level: 1 }] }] },
    { title: 'Mango Treat', games: [{ name: 'Count to 9', icon: '🥭', of: [{ generator: 'counting', max: 9 }, { generator: 'neighbours', min: 1, max: 9 }, { generator: 'compare', max: 9 }] }] },
    { title: 'Making 10', keep: ['q1-count'], games: [{ name: 'Make Ten', icon: '🔟', of: [{ generator: 'make-ten' }] }] },
    { title: 'How Many?', keep: ['cnt-1'], games: [{ name: 'Add and Take Away', icon: '➕', of: [{ generator: 'add-sub', max: 9, ops: ['+'], mode: 'pictures' }, { generator: 'add-sub', max: 9, ops: ['-'], mode: 'pictures' }] }] },
    { title: 'Vegetable Farm', games: [{ name: 'Vegetable Sums', icon: '🥕', of: [{ generator: 'add-sub', min: 10, max: 20, ops: ['+'], mode: 'pictures' }, { generator: 'add-sub', min: 10, max: 20, ops: ['-'], mode: 'pictures' }, { generator: 'word-problem', max: 20, ops: ['+', '-'] }] }] },
    { title: "Lina's Family", keep: ['q1-measure'], games: [] },
    { title: 'Fun with Numbers', games: [{ name: 'Numbers 21 to 99', icon: '🔢', of: [{ generator: 'place-value', max: 99 }, { generator: 'neighbours', min: 21, max: 99 }, { generator: 'compare', min: 21, max: 99 }, { generator: 'number-names', min: 21, max: 99 }] }] },
    { title: 'Utsav', keep: ['q1-pattern'], games: [] },
    { title: 'How do I Spend my Day?', keep: ['q1-time'], games: [] },
    { title: 'How Many Times?', games: [{ name: 'Same-Size Groups', icon: '🧺', of: [{ generator: 'groups', max: 4 }, { generator: 'double-half', max: 5 }] }] },
    { title: 'How Much Can We Spend?', keep: ['q1-money'], games: [] },
    { title: 'So Many Toys', keep: ['q1-data'], games: [] },
  ],
  2: [
    { title: 'A Day at the Beach', keep: ['q2-count', 'q2-skip'], games: [] },
    { title: 'Shapes Around Us', games: [{ name: 'Solid Shapes', icon: '🧊', of: [{ generator: 'shape-name', mode: 'solid' }, { generator: 'picture-quiz', qs: ROLL }] }] },
    { title: 'Fun with Numbers', keep: ['dist-2'], games: [{ name: 'Numbers to 100', icon: '🔢', of: [{ generator: 'neighbours', min: 1, max: 100 }, { generator: 'compare', min: 11, max: 100 }, { generator: 'number-names', min: 11, max: 99 }, { generator: 'expanded', max: 99 }] }] },
    { title: 'Shadow Story (Togalu)', games: [{ name: 'Whose Shadow?', icon: '🌗', of: [{ generator: 'shadow' }, { generator: 'shape-name' }, { generator: 'shape-parts' }] }] },
    { title: 'Playing with Lines', games: [{ name: 'Lines, Lines, Lines', icon: '📏', rounds: 4, of: [{ generator: 'lines' }] }] },
    { title: 'Decoration for Festival', keep: ['hop-2', 'q2-pattern'], games: [{ name: 'Festival Sums', icon: '🎊', of: [{ generator: 'add-sub', min: 21, max: 99, ops: ['+'] }, { generator: 'add-sub', min: 21, max: 99, ops: ['-'] }, { generator: 'word-problem', max: 50, ops: ['+', '-'] }] }] },
    { title: "Rani's Gift", keep: ['q2-measure'], games: [{ name: 'Heavy or Light?', icon: '⚖️', of: [{ generator: 'picture-quiz', qs: HEAVY }] }] },
    { title: 'Grouping and Sharing', games: [{ name: 'Group and Share', icon: '🍪', of: [{ generator: 'groups', max: 5, level: 2 }, { generator: 'equal-share', maxItems: 20, divisorMax: 5 }] }] },
    { title: 'Which Season is it?', keep: ['q2-time'], games: [{ name: 'Months and Seasons', icon: '🌦️', of: [{ generator: 'picture-quiz', qs: SEASON }, { generator: 'months' }] }] },
    { title: 'Fun at the Fair', games: [{ name: 'Money at the Fair', icon: '🎡', of: [{ generator: 'money', maxAmount: 100 }] }] },
    { title: 'Data Handling', keep: ['q2-data'], games: [{ name: 'Read the Chart', icon: '📊', of: [{ generator: 'bar-chart' }] }] },
  ],
  3: [
    { title: "What's in a Name?", keep: ['q3-data'], games: [{ name: 'Number Names', icon: '🔤', of: [{ generator: 'number-names', min: 11, max: 99 }, { generator: 'compare', max: 99 }, { generator: 'expanded', max: 99 }] }] },
    { title: 'Toy Joy', games: [{ name: 'Toy Shapes', icon: '🧸', of: [{ generator: 'shape-name', mode: 'solid' }, { generator: 'shape-parts', mode: 'solid' }] }] },
    { title: 'Double Century', games: [{ name: 'Numbers to 200', icon: '🏏', of: [{ generator: 'neighbours', min: 101, max: 200 }, { generator: 'compare', min: 101, max: 200 }, { generator: 'digit-value', max: 200 }, { generator: 'number-names', min: 101, max: 200 }] }] },
    { title: 'Vacation with My Nani Maa', games: [{ name: 'Two-Digit Sums', icon: '🧳', of: [{ generator: 'add-sub', min: 21, max: 99, ops: ['+'] }, { generator: 'add-sub', min: 21, max: 99, ops: ['-'] }, { generator: 'word-problem', max: 99, ops: ['+', '-'] }] }] },
    { title: 'Fun with Shapes', keep: ['q3-pattern'], games: [{ name: 'Sides and Corners', icon: '🔷', of: [{ generator: 'shape-name' }, { generator: 'shape-parts' }] }] },
    { title: 'House of Hundreds – I', games: [{ name: 'Hundreds, Tens, Ones', icon: '💯', of: [{ generator: 'digit-value', max: 999 }, { generator: 'expanded', max: 999 }, { generator: 'skip-count', steps: [10, 50, 100] }] }] },
    { title: 'Raksha Bandhan', keep: ['tbl-3', 'area-3', 'split-4', 'q3-share', 'divgrid-3'], games: [{ name: 'Times and Share Stories', icon: '🎁', of: [{ generator: 'word-problem', max: 50, divisorMax: 5, ops: ['×'] }, { generator: 'word-problem', max: 50, divisorMax: 5, ops: ['÷'] }] }] },
    { title: 'Fair Share', keep: ['q3-fraction'], games: [{ name: 'Double and Half', icon: '🍰', of: [{ generator: 'double-half', max: 20 }] }] },
    { title: 'House of Hundreds – II', keep: ['q3-count'], games: [{ name: 'Up to 1000', icon: '🏠', of: [{ generator: 'neighbours', min: 301, max: 1000 }, { generator: 'compare', min: 301, max: 999 }, { generator: 'number-names', min: 201, max: 999 }] }] },
    { title: 'Fun at Class Party!', games: [{ name: 'Measure It', icon: '📏', of: [{ generator: 'picture-quiz', qs: LENGTH3 }, { generator: 'convert' }] }] },
    { title: 'Filling and Lifting', keep: ['q3-measure'], games: [{ name: 'Weigh and Pour', icon: '🫗', of: [{ generator: 'picture-quiz', qs: POUR3 }] }] },
    { title: 'Give and Take', keep: ['q3-money'], games: [{ name: 'Big Sums', icon: '➕', of: [{ generator: 'add-sub', min: 200, max: 999, ops: ['+'] }, { generator: 'add-sub', min: 200, max: 999, ops: ['-'] }, { generator: 'add-sub', max: 99, ops: ['+', '-'], mode: 'missing' }, { generator: 'word-problem', max: 500, ops: ['+', '-'] }] }] },
    { title: 'Time Goes On', keep: ['q3-time'], games: [{ name: 'Clock and Calendar', icon: '📅', of: [{ generator: 'duration' }, { generator: 'months', level: 2 }] }] },
    { title: 'The Surajkund Fair', games: [{ name: 'Matching Halves', icon: '🦋', of: [{ generator: 'symmetry' }, { generator: 'bar-chart' }] }] },
  ],
  4: [
    { title: 'Shapes Around Us', games: [{ name: 'Faces, Edges, Corners', icon: '🧊', of: [{ generator: 'shape-parts', mode: 'solid' }, { generator: 'picture-quiz', qs: CIRCLE }, { generator: 'shape-parts' }] }] },
    { title: 'Hide and Seek', games: [{ name: 'Find It on the Map', icon: '🗺️', of: [{ generator: 'picture-quiz', qs: VIEWS }] }] },
    { title: 'Pattern Around Us', keep: ['q4-pattern'], games: [{ name: 'Odd, Even, Next', icon: '🔢', of: [{ generator: 'odd-even', max: 99 }, { generator: 'skip-count', steps: [3, 4, 6, 9, 11, 25] }] }] },
    { title: 'Thousands Around Us', keep: ['q4-count', 'slide-4'], games: [{ name: 'Four-Digit Numbers', icon: '🏛️', of: [{ generator: 'neighbours', min: 1001, max: 9999 }, { generator: 'digit-value', max: 9999 }, { generator: 'expanded', max: 9999 }, { generator: 'number-names', min: 1001, max: 9999 }] }] },
    { title: 'Sharing and Measuring', keep: ['q4-fraction', 'frac-pie-4', 'fraccmp-4'], games: [] },
    { title: 'Measuring Length', keep: ['q4-measure'], games: [{ name: 'Fences and Lengths', icon: '📐', of: [{ generator: 'convert' }, { generator: 'perimeter' }] }] },
    { title: 'The Cleanest Village', keep: ['q4-money'], games: [{ name: 'Village Sums', icon: '🧹', of: [{ generator: 'add-sub', min: 2000, max: 9999, ops: ['+'] }, { generator: 'add-sub', min: 2000, max: 9999, ops: ['-'] }, { generator: 'word-problem', max: 2000, ops: ['+', '-'] }] }] },
    { title: 'Weigh it, Pour it', games: [{ name: 'Kilos and Litres', icon: '⚖️', of: [{ generator: 'convert', mode: 'weight' }, { generator: 'picture-quiz', qs: WEIGH4 }] }] },
    { title: 'Equal Groups', keep: ['q4-table', 'div-4'], games: [{ name: 'Times Ten', icon: '✖️', of: [{ generator: 'big-multiply', mode: 'tens' }, { generator: 'times-table', tables: [6, 7, 8, 9, 10] }] }] },
    { title: 'Elephants, Tigers, and Leopards', games: [{ name: 'Round It Off', icon: '🐘', of: [{ generator: 'rounding', max: 999 }, { generator: 'compare', min: 1000, max: 9999 }] }] },
    { title: 'Fun with Symmetry', games: [{ name: 'Mirror Lines', icon: '🦋', of: [{ generator: 'symmetry' }, { generator: 'picture-quiz', qs: SYMM4 }] }] },
    { title: 'Ticking Clocks and Turning Calendar', keep: ['q4-time'], games: [{ name: 'Hours and Minutes', icon: '⏰', of: [{ generator: 'duration', level: 2 }, { generator: 'day-clock' }, { generator: 'months', level: 2 }] }] },
    { title: 'The Transport Museum', games: [{ name: 'Multiply and Divide', icon: '🚂', of: [{ generator: 'big-multiply', max: 49 }, { generator: 'word-problem', max: 90, ops: ['×', '÷'] }] }] },
    { title: 'Data Handling', keep: ['q4-data'], games: [] },
  ],
};
