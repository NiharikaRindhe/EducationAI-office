import { activity, Q, type ChapterActivity } from './types';

const C = 5 as const;

export const CLASS_5_ACTIVITIES: ChapterActivity[] = [
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 1, chapterTitle: 'The Fish Tale',
    slug: 'large-numbers', name: 'Lakhs & Crores Stories', icon: '🐟',
    description: 'Join fishing boats and busy markets to add, compare and name numbers in thousands, lakhs and crores.',
    questions: [
      Q.mcq(
        'What is the total catch of both boats, in kilograms?',
        ['77,787', '77,887', '78,887', '67,787'],
        1,
        {
          scene: 'Dawn at a Kerala harbour. Meena’s boat hauls in 45,678 kg of fish this week. Raju’s boat, working the same waters, brings 32,109 kg. The auctioneer wants one grand total before the lorries leave.',
          explanation: '45,678 + 32,109 = 77,887 kg.',
        },
      ),
      Q.short(
        'Write that total catch using digits only, without commas.',
        '77887',
        { accepted: ['77887', '77,887', '77 887'], rubric: 'Add 45678 + 32109.' },
      ),
      Q.mcq(
        'How do we write 45,678 in words in the Indian system?',
        ['Forty-five thousand six hundred seventy-eight', 'Four lakh five thousand six hundred seventy-eight', 'Forty-five lakh six hundred seventy-eight', 'Four thousand five hundred sixty-seven'],
        0,
        '45,678 is forty-five thousand, not four lakh.',
      ),
      Q.mcq(
        'How many more kilograms were sold in January than in February?',
        ['26,550', '23,550', '27,450', '1,25,000'],
        0,
        {
          scene: 'The fish market board shows January sales of 1,25,000 kg and February sales of 98,450 kg. Traders argue about which month was busier and by how much.',
          explanation: '1,25,000 − 98,450 = 26,550 kg.',
        },
      ),
      Q.short(
        'Write that difference using digits only (no commas).',
        '26550',
        { accepted: ['26550', '26,550', '26 550'] },
      ),
      Q.mcq(
        'How many more kilograms is 9,87,654 than 9,78,654?',
        ['9,000', '90,000', '900', '1,000'],
        0,
        {
          scene: 'Four boats report 9,87,654 kg, 9,78,654 kg, 9,87,546 kg and 9,86,754 kg. The auctioneer asks by how much the heaviest beats 9,78,654 kg.',
          explanation: '9,87,654 − 9,78,654 = 9,000 kg (they first differ in the thousands / ten-thousands group).',
        },
      ),
      Q.short(
        'How many lakhs make 1 crore?',
        '100',
        { accepted: ['100', '100 lakhs', 'one hundred', '1 hundred'], scene: 'A poster at the harbour office says a record year hit “1 crore kilograms”. A Class 5 child asks how many lakhs that is.', rubric: '1 crore = 100 lakhs.' },
      ),
      Q.mcq(
        'In the Indian place-value system, the digit 2 in 2,45,678 stands for',
        ['2 thousands', '2 lakhs', '2 crores', '2 tens'],
        1,
        '2,45,678 is two lakh forty-five thousand six hundred seventy-eight.',
      ),
      Q.mcq(
        'Which number is the same as 3 lakh 8 thousand 40?',
        ['38,040', '3,08,040', '3,80,040', '30,840'],
        1,
        '3 lakh + 8 thousand + 40 = 3,08,040.',
      ),
      Q.short(
        'A boat sold fish for ₹50,000 on Monday and ₹75,000 on Tuesday. What is the two-day total in rupees?',
        '125000',
        { accepted: ['125000', '1,25,000', '125000 rupees', '₹125000', '₹1,25,000'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 2, chapterTitle: 'Shapes and Angles',
    slug: 'angles', name: 'Angle Detective', icon: '📐',
    description: 'Hunt acute, right, obtuse and straight angles in letters, clocks and classroom corners.',
    questions: [
      Q.mcq(
        'What kind of angle does the capital letter L form?',
        ['acute angle', 'right angle', 'obtuse angle', 'straight angle'],
        1,
        {
          scene: 'On the blackboard, your teacher traces the capital letter L with chalk. One stroke goes up, the other goes sideways, and they meet at the corner like the corner of your desk.',
          explanation: 'L meets at 90°, a right angle.',
        },
      ),
      Q.short(
        'A straight angle measures how many degrees?',
        '180',
        { accepted: ['180', '180°', '180 degrees', 'one hundred eighty'] },
      ),
      Q.mcq(
        'The angle inside a capital V is usually',
        ['a right angle', 'an acute angle', 'a reflex angle', 'a straight angle'],
        1,
        'The arms of V open less than 90°, so the angle is acute.',
      ),
      Q.mcq(
        'An angle of 125° is',
        ['acute', 'right', 'obtuse', 'straight'],
        2,
        {
          scene: 'Aarav opens a geometry box and measures the angle of a broken umbrella rib: the protractor reads 125°. He wonders whether to call it acute, right, obtuse or straight.',
          explanation: 'Greater than 90° and less than 180° is obtuse.',
        },
      ),
      Q.short(
        'A right angle measures how many degrees?',
        '90',
        { accepted: ['90', '90°', '90 degrees'] },
      ),
      Q.mcq(
        'The hands of a clock at 3:00 form a',
        ['acute angle', 'right angle', 'obtuse angle', 'straight angle'],
        1,
        'At 3:00 the hands are a quarter-turn apart: 90°.',
      ),
      Q.short(
        'At 6:00 the clock hands form a straight line. How many degrees is that angle?',
        '180',
        {
          accepted: ['180', '180°', '180 degrees'],
          scene: 'The school clock hangs over the assembly ground. When both hands point opposite ways at 6:00, they make one flat line.',
        },
      ),
      Q.mcq(
        'Which of these is an acute angle?',
        ['90°', '45°', '180°', '135°'],
        1,
        'Acute angles are less than 90°.',
      ),
      Q.mcq(
        'The corner of a square notebook is',
        ['an acute angle', 'a right angle', 'an obtuse angle', 'a reflex angle'],
        1,
        'Each corner of a square is 90°.',
      ),
      Q.short(
        'How many right angles are there in a straight angle?',
        '2',
        { accepted: ['2', 'two', '2 right angles'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 3, chapterTitle: 'How Many Squares?',
    slug: 'area-compare', name: 'Same Area, Different Fence', icon: '🟦',
    description: 'Compare rectangles that share the same area but need different lengths of fence.',
    questions: [
      Q.mcq(
        'Do the two flower beds have the same area?',
        ['No, A is larger', 'Yes, both are 24 cm²', 'No, B is larger', 'Cannot say without the fence'],
        1,
        {
          scene: 'In the school garden, Rectangle A is 6 cm by 4 cm on the plan. Rectangle B is 8 cm by 3 cm. The gardener says they will hold the same number of square tiles, but one will need a longer ribbon fence.',
          explanation: '6 × 4 = 24 and 8 × 3 = 24, so the areas match.',
        },
      ),
      Q.short(
        'What is the area of each rectangle in square centimetres?',
        '24',
        { accepted: ['24', '24 cm²', '24 sq cm', 'both 24'] },
      ),
      Q.mcq(
        'What is the perimeter of rectangle A (6 cm × 4 cm)?',
        ['10 cm', '20 cm', '24 cm', '12 cm'],
        1,
        'Perimeter = 2 × (6 + 4) = 20 cm.',
      ),
      Q.mcq(
        'What is the perimeter of rectangle B (8 cm × 3 cm)?',
        ['11 cm', '22 cm', '24 cm', '16 cm'],
        1,
        {
          scene: 'The gardener walks the edge of bed B on the plan: 8 cm, then 3 cm, then 8 cm, then 3 cm again.',
          explanation: '2 × (8 + 3) = 22 cm.',
        },
      ),
      Q.short(
        'How many centimetres longer is the fence of B than the fence of A?',
        '2',
        { accepted: ['2', '2 cm', '2 centimetres'] },
      ),
      Q.mcq(
        'Two shapes with the same area',
        ['must have the same perimeter', 'may have different perimeters', 'must both be squares', 'cannot both be rectangles'],
        1,
        'Same area can still mean different boundaries — A and B prove it.',
      ),
      Q.short(
        'Area of a rectangle is length times what?',
        'breadth',
        { accepted: ['breadth', 'width', 'breadth or width'], scene: 'Your teacher writes “Area = length × ?” and waits. The class has just tiled both garden beds.' },
      ),
      Q.mcq(
        'Area of a rectangle is',
        ['length + breadth', 'length × breadth', '2 × (length + breadth)', 'length − breadth'],
        1,
      ),
      Q.mcq(
        'A 5 cm by 5 cm square has area',
        ['10 cm²', '20 cm²', '25 cm²', '15 cm²'],
        2,
        '5 × 5 = 25 cm².',
      ),
      Q.short(
        'How many 1 cm squares cover a 6 cm by 4 cm rectangle?',
        '24',
        { accepted: ['24', '24 squares'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 4, chapterTitle: 'Parts and Wholes',
    slug: 'fractions', name: 'Equivalent Fractions', icon: '🍫',
    description: 'Share chocolate bars and collections to see equivalent fractions and a fraction of a group.',
    questions: [
      Q.mcq(
        'Did Riya and her brother eat the same amount of chocolate?',
        ['No, Riya ate more', 'Yes, because 2/8 = 1/4', 'No, her brother ate more', 'Only if the bar had 16 pieces'],
        1,
        {
          scene: 'Riya snaps a chocolate bar and eats 1/4 of it. Her brother takes the same bar and eats 2/8. They both claim the other got a bigger share. The wrapper still shows the bar was divided into equal pieces.',
          explanation: 'Multiply 1/4 by 2/2 to get 2/8. The amounts match.',
        },
      ),
      Q.short(
        'The bar has 12 equal pieces. If Riya eats 1/4 of it, how many pieces does she eat?',
        '3',
        { accepted: ['3', '3 pieces'] },
      ),
      Q.mcq(
        'Which fraction is equivalent to 2/5?',
        ['4/10', '3/5', '2/10', '5/2'],
        0,
        '2/5 × 2/2 = 4/10.',
      ),
      Q.mcq(
        '3/6 in lowest terms is',
        ['3/6', '1/2', '2/3', '6/3'],
        1,
        {
          scene: 'A pizza is cut into 6 equal slices. Three slices sit on one plate. A friend says “that’s half the pizza.” Another friend says “no, that’s 3/6, which is different.”',
          explanation: 'Divide numerator and denominator by 3: 3/6 = 1/2.',
        },
      ),
      Q.short(
        'Write 3/6 in lowest terms.',
        '1/2',
        { accepted: ['1/2', '½', '1 / 2'] },
      ),
      Q.mcq(
        'What is 1/3 of 18 laddoos?',
        ['3', '6', '9', '12'],
        1,
        '18 ÷ 3 = 6.',
      ),
      Q.short(
        'What is 1/3 of 18?',
        '6',
        { accepted: ['6', '6 laddoos'], scene: 'Amma plates 18 laddoos for a festival. She wants to pack one-third of them for the neighbours.' },
      ),
      Q.mcq(
        'Which pair are equivalent fractions?',
        ['1/2 and 2/4', '1/2 and 1/3', '2/3 and 3/2', '1/4 and 1/8'],
        0,
        '2/4 = 1/2.',
      ),
      Q.mcq(
        'A whole chocolate bar is the fraction',
        ['0/4', '1/4', '4/4', '2/8 only'],
        2,
        '4/4 means all four equal parts — the whole bar.',
      ),
      Q.short(
        'Write a fraction equivalent to 1/4 that has denominator 8.',
        '2/8',
        { accepted: ['2/8', '2 / 8'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 5, chapterTitle: 'Does it Look the Same?',
    slug: 'symmetry', name: 'Mirror Lines', icon: '🪞',
    description: 'Fold letters and shapes to find lines of symmetry and half-turn surprises.',
    questions: [
      Q.mcq(
        'How many lines of symmetry does a square paper have?',
        ['1', '2', '3', '4'],
        3,
        {
          scene: 'You fold a square origami sheet. It matches along both diagonals and along both mid-lines that cut the square into two rectangles. Four perfect folds, four matches.',
          explanation: 'A square has 4 lines of symmetry.',
        },
      ),
      Q.short(
        'How many lines of symmetry does a square have? Write the number.',
        '4',
        { accepted: ['4', 'four', '4 lines'] },
      ),
      Q.mcq(
        'Which capital letter has a vertical line of symmetry?',
        ['F', 'A', 'J', 'G'],
        1,
        'A looks the same if you place a mirror down its middle.',
      ),
      Q.mcq(
        'A circle’s lines of symmetry are',
        ['exactly one', 'exactly two', 'exactly four', 'infinitely many'],
        3,
        {
          scene: 'Kabir traces a round steel plate and tries to count mirror lines. Every diameter he draws seems to work. He stops counting after twenty and laughs.',
          explanation: 'Any diameter is a line of symmetry, so there are infinitely many.',
        },
      ),
      Q.short(
        'Does a circle have finitely many or infinitely many lines of symmetry? Write one word: finite or infinite.',
        'infinite',
        { accepted: ['infinite', 'infinitely many', 'infinity', 'unlimited'] },
      ),
      Q.mcq(
        'Which shape has no line of symmetry?',
        ['Equilateral triangle', 'Scalene triangle', 'Rectangle', 'Isosceles triangle'],
        1,
        'A scalene triangle has all sides different, so no mirror line.',
      ),
      Q.short(
        'A figure that matches itself after a half-turn has what kind of symmetry? One word.',
        'rotational',
        { accepted: ['rotational', 'rotation', 'rotational symmetry'], scene: 'You turn a cut-out letter N halfway around. It sits in the same outline. Your teacher calls that a half-turn match.' },
      ),
      Q.mcq(
        'Which capital letter has no line of symmetry?',
        ['H', 'O', 'F', 'X'],
        2,
        'F does not match itself across a vertical or horizontal mirror.',
      ),
      Q.mcq(
        'An isosceles triangle that is not equilateral usually has',
        ['0 lines of symmetry', '1 line of symmetry', '3 lines of symmetry', '4 lines of symmetry'],
        1,
        'The line from the apex to the base midpoint is the one mirror line.',
      ),
      Q.short(
        'How many lines of symmetry does a rectangle that is not a square have?',
        '2',
        { accepted: ['2', 'two', '2 lines'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 6, chapterTitle: "Be My Multiple, I'll be Your Factor",
    slug: 'factors-multiples', name: 'Factors & Multiples', icon: '✖️',
    description: 'Find HCF, LCM, primes and the divisibility tricks for 2, 3, 5 and 10.',
    questions: [
      Q.mcq(
        'What is the smallest number exactly divisible by both 4 and 6?',
        ['6', '8', '12', '24'],
        2,
        {
          scene: 'The sports teacher wants to make teams that can split evenly into groups of 4 for kho-kho and groups of 6 for relay. She needs the smallest number of children that works for both.',
          explanation: 'LCM of 4 and 6 is 12.',
        },
      ),
      Q.short(
        'Write that smallest common multiple of 4 and 6.',
        '12',
        { accepted: ['12'] },
      ),
      Q.mcq(
        'The first three common multiples of 4 and 6 are',
        ['4, 6, 12', '12, 24, 36', '8, 12, 16', '6, 12, 18'],
        1,
        'Multiples of 12: 12, 24, 36…',
      ),
      Q.mcq(
        'Which number is prime?',
        ['21', '27', '29', '33'],
        2,
        {
          scene: 'Four house numbers sit on a lane: 21, 27, 29 and 33. Only one house has a number that cannot be arranged into a rectangle of equal rows except a single line of 1.',
          explanation: '29 has no factors other than 1 and 29.',
        },
      ),
      Q.short(
        'Find the HCF of 18 and 24.',
        '6',
        { accepted: ['6'] },
      ),
      Q.mcq(
        'A number is divisible by 5 if it',
        ['ends in 2 or 4', 'ends in 0 or 5', 'has even digits only', 'is greater than 50'],
        1,
        'The rule: last digit 0 or 5.',
      ),
      Q.short(
        'Is 45 divisible by 5? Write yes or no.',
        'yes',
        { accepted: ['yes', 'Yes', 'YES'], scene: 'A packet of 45 bindis must be shared equally among 5 friends. Will anyone be left with a leftover bindi?' },
      ),
      Q.mcq(
        'A number is divisible by 2 if it is',
        ['odd', 'even', 'ending in 5 only', 'a prime'],
        1,
        'Even numbers (last digit 0, 2, 4, 6, 8) are divisible by 2.',
      ),
      Q.mcq(
        'Which number is divisible by 3?',
        ['14', '22', '27', '16'],
        2,
        '2 + 7 = 9, and 9 is divisible by 3.',
      ),
      Q.short(
        'List the factors of 12 as numbers separated by commas, smallest to largest.',
        '1, 2, 3, 4, 6, 12',
        { accepted: ['1, 2, 3, 4, 6, 12', '1,2,3,4,6,12', '1 2 3 4 6 12'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 7, chapterTitle: 'Can You See the Pattern?',
    slug: 'patterns', name: 'Number Patterns', icon: '🔢',
    description: 'Spot the rule, grow the next term, and crack simple letter-number codes.',
    questions: [
      Q.mcq(
        'What number comes next: 2, 5, 8, 11, __?',
        ['12', '13', '14', '15'],
        2,
        {
          scene: 'On rangoli-dot paper, Meera makes a growing line of dots: 2, then 5, then 8, then 11. Each time she adds the same number of extra dots. Her brother tries to guess the next pile.',
          explanation: 'Add 3 each time: 11 + 3 = 14.',
        },
      ),
      Q.short(
        'Complete: 2, 5, 8, 11, ____.',
        '14',
        { accepted: ['14'] },
      ),
      Q.mcq(
        'The rule in 3, 6, 12, 24, … is',
        ['add 3', 'multiply by 2', 'add 6', 'square the number'],
        1,
        'Each term is twice the one before.',
      ),
      Q.mcq(
        'If A=1, B=2, C=3 and so on, the code 3-1-20 stands for which word?',
        ['ACT', 'CAT', 'BAT', 'CAB'],
        1,
        {
          scene: 'A secret-message club in Class 5 writes numbers instead of letters. A slip under your desk says 3-1-20. The key on the wall starts A=1, B=2, C=3…',
          explanation: '3=C, 1=A, 20=T → CAT.',
        },
      ),
      Q.short(
        'If A=1, B=2, C=3, what word is 3-1-20?',
        'CAT',
        { accepted: ['CAT', 'cat', 'Cat'] },
      ),
      Q.mcq(
        'Odd numbers: 15, 17, 19, ____. The next number is',
        ['20', '21', '22', '23'],
        1,
        'Odd numbers increase by 2: 19 + 2 = 21.',
      ),
      Q.short(
        'Write the next odd number after 19.',
        '21',
        { accepted: ['21'], scene: 'House numbers on one side of the street are only odds: 15, 17, 19…' },
      ),
      Q.mcq(
        'In a growing pattern, each next term is found by',
        ['guessing a new rule every time', 'using the same rule on the previous term', 'always adding 1', 'always multiplying by 10'],
        1,
      ),
      Q.mcq(
        'What comes next: 1, 4, 9, 16, __?',
        ['20', '25', '24', '18'],
        1,
        'Square numbers: 1², 2², 3², 4², 5² = 25.',
      ),
      Q.short(
        'What is the next term after 16 in 1, 4, 9, 16, …?',
        '25',
        { accepted: ['25'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 8, chapterTitle: 'Mapping Your Way',
    slug: 'maps', name: 'Map Scale & Directions', icon: '🗺️',
    description: 'Read symbols, scale and the four directions so a map can take you to the right gate.',
    questions: [
      Q.mcq(
        'If you face North and turn right, which way do you face?',
        ['South', 'East', 'West', 'North'],
        1,
        {
          scene: 'You stand at the school gate facing the North Star poster on the wall. The PE teacher says, “Turn right and walk to the football field.” The field is toward the rising sun.',
          explanation: 'Right of North is East.',
        },
      ),
      Q.short(
        'A map scale is 1 cm = 100 m. A road drawn 5 cm long is how many metres on the ground?',
        '500',
        { accepted: ['500', '500 m', '500 metres', '500 meters'] },
      ),
      Q.mcq(
        'A map legend (key) is used to',
        ['colour the title only', 'explain what the symbols mean', 'measure your height', 'hide the scale'],
        1,
        'The key tells you that a tree mark, a well, or a temple symbol means that thing on the ground.',
      ),
      Q.mcq(
        'Which direction is opposite East?',
        ['North', 'South', 'West', 'North-East'],
        2,
        {
          scene: 'On the classroom compass rose, East points to the window. Your friend asks what you would face if you turned all the way around to the opposite wall.',
          explanation: 'West is opposite East.',
        },
      ),
      Q.short(
        'Name the direction opposite East. One word.',
        'West',
        { accepted: ['West', 'west', 'WEST'] },
      ),
      Q.mcq(
        'The four main (cardinal) directions are North, South, East and',
        ['North-East', 'West', 'Up', 'Left only'],
        1,
      ),
      Q.short(
        'Write the four main directions in this order, separated by commas: North, South, East, and the missing one.',
        'North, South, East, West',
        {
          accepted: ['North, South, East, West', 'North,South,East,West', 'north, south, east, west'],
          scene: 'A treasure-hunt map lists N, S, E and a blank. Fill the last cardinal direction.',
        },
      ),
      Q.mcq(
        'If 1 cm on a map stands for 2 km, then 3 cm stands for',
        ['3 km', '5 km', '6 km', '2 km'],
        2,
        '3 × 2 = 6 km.',
      ),
      Q.mcq(
        'If you face South and turn left, you face',
        ['North', 'East', 'West', 'South'],
        1,
        'Left of South is East.',
      ),
      Q.short(
        'Scale 1 cm = 100 m. How many centimetres on the map show a 200 m path?',
        '2',
        { accepted: ['2', '2 cm', '2 centimetres'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 11, chapterTitle: 'Area and its Boundary',
    slug: 'perimeter-area', name: 'Fields & Fences', icon: '🌾',
    description: 'Walk the boundary of fields, then fill the inside — perimeter, area and fencing cost.',
    questions: [
      Q.mcq(
        'How many metres of fencing are needed for the field?',
        ['50 m', '100 m', '600 m', '80 m'],
        1,
        {
          scene: 'A rectangular field near the village is 30 m long and 20 m wide. The panchayat wants a wire fence right around it, with no extra loops, just one full boundary.',
          explanation: 'Perimeter = 2 × (30 + 20) = 100 m.',
        },
      ),
      Q.short(
        'Write the fencing length in metres (digits only).',
        '100',
        { accepted: ['100', '100 m', '100 metres'] },
      ),
      Q.mcq(
        'If the wire costs ₹15 per metre, the total fencing cost is',
        ['₹150', '₹1,500', '₹15,000', '₹115'],
        1,
        '100 × 15 = 1,500 rupees.',
      ),
      Q.mcq(
        'Area of a 12 cm by 5 cm rectangle is',
        ['17 cm²', '34 cm²', '60 cm²', '24 cm²'],
        2,
        {
          scene: 'A craft paper for a greeting card is 12 cm long and 5 cm wide. You need to know how much glitter paper will cover it completely, with no overlap.',
          explanation: '12 × 5 = 60 cm².',
        },
      ),
      Q.short(
        'Area of a 12 cm by 5 cm rectangle is ____ cm².',
        '60',
        { accepted: ['60', '60 cm²', '60 sq cm'] },
      ),
      Q.mcq(
        'Perimeter is the length of the boundary; area is',
        ['also the boundary', 'the space inside', 'always bigger than perimeter', 'measured only in metres'],
        1,
      ),
      Q.short(
        'A square of side 8 cm has what perimeter in centimetres?',
        '32',
        { accepted: ['32', '32 cm'], scene: 'Four equal sides of a square rangoli border, each 8 cm.' },
      ),
      Q.mcq(
        'A square of side 8 cm has perimeter',
        ['16 cm', '32 cm', '64 cm', '24 cm'],
        1,
        '4 × 8 = 32 cm.',
      ),
      Q.mcq(
        'The area of that 8 cm square is',
        ['16 cm²', '32 cm²', '64 cm²', '24 cm²'],
        2,
        '8 × 8 = 64 cm².',
      ),
      Q.short(
        'Wire costs ₹15 a metre and you need 100 m. What is the cost in rupees?',
        '1500',
        { accepted: ['1500', '1,500', '₹1500', '₹1,500'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 12, chapterTitle: 'Smart Charts',
    slug: 'charts', name: 'Read the Chart', icon: '📊',
    description: 'Read tallies, pictographs and tables the way a weather monitor reads the week.',
    questions: [
      Q.mcq(
        'On which day did it rain the most?',
        ['Monday', 'Tuesday', 'Wednesday', 'same every day'],
        1,
        {
          scene: 'The class weather chart: Monday 10 mm, Tuesday 15 mm, Wednesday 5 mm. Someone left a puddle story for each day, but the numbers tell you which afternoon was wettest.',
          explanation: 'Tuesday’s 15 mm is the greatest.',
        },
      ),
      Q.short(
        'What was the total rainfall in millimetres over the three days?',
        '30',
        { accepted: ['30', '30 mm', '30 millimetres'] },
      ),
      Q.mcq(
        'In a pictograph, one 🚗 stands for 5 cars. Three 🚗 symbols mean',
        ['3 cars', '8 cars', '15 cars', '5 cars'],
        2,
        '3 × 5 = 15.',
      ),
      Q.mcq(
        'A tally bundle of five looks like',
        ['five separate dots', 'four lines with a diagonal through them', 'a circle with 5 inside', 'the digit 5 only'],
        1,
        {
          scene: 'During a traffic survey, every fifth car gets a slash across four upright marks. The page fills with little gates of five.',
          explanation: 'The fifth tally is the diagonal bar across four lines.',
        },
      ),
      Q.short(
        'Three car symbols, each worth 5 cars, stand for how many cars?',
        '15',
        { accepted: ['15', '15 cars'] },
      ),
      Q.mcq(
        'The number that appears most often in a list is called the',
        ['mean', 'mode', 'range', 'total'],
        1,
      ),
      Q.short(
        'What do we call the number that appears most often in a list? One word.',
        'mode',
        { accepted: ['mode', 'Mode'], scene: 'Favourite fruits: mango, mango, banana, mango, apple. Mango shows up most.' },
      ),
      Q.mcq(
        'How much more rain fell on Tuesday than on Wednesday?',
        ['5 mm', '10 mm', '15 mm', '20 mm'],
        1,
        '15 − 5 = 10 mm.',
      ),
      Q.mcq(
        'A pictograph must have a',
        ['key that tells what one symbol stands for', 'protractor', 'cube net', 'compass rose only'],
        0,
      ),
      Q.short(
        'Monday 10 mm + Tuesday 15 mm + Wednesday 5 mm = how many mm?',
        '30',
        { accepted: ['30', '30 mm'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 13, chapterTitle: 'Ways to Multiply and Divide',
    slug: 'mul-div', name: 'Multiply & Divide Stories', icon: '🧮',
    description: 'Pack mangoes, share laddoos and count buses with multi-step multiply and divide stories.',
    questions: [
      Q.mcq(
        'How many mangoes are in 15 crates if each crate holds 24?',
        ['240', '360', '390', '150'],
        1,
        {
          scene: 'At the mandi, each wooden crate is packed with 24 Alphonso mangoes. A lorry is loaded with 15 such crates for the city market.',
          explanation: '24 × 15 = 360.',
        },
      ),
      Q.short(
        '24 mangoes × 15 crates = how many mangoes?',
        '360',
        { accepted: ['360', '360 mangoes'] },
      ),
      Q.mcq(
        '360 laddoos packed in boxes of 12 need how many boxes?',
        ['12', '24', '30', '36'],
        2,
        '360 ÷ 12 = 30.',
      ),
      Q.mcq(
        '48 ÷ 6 =',
        ['6', '7', '8', '9'],
        2,
        {
          scene: 'Six friends share 48 marbles equally after a game. Nobody should get a leftover marble.',
          explanation: '48 ÷ 6 = 8.',
        },
      ),
      Q.short(
        '360 laddoos in boxes of 12: how many boxes?',
        '30',
        { accepted: ['30', '30 boxes'] },
      ),
      Q.mcq(
        '25 × 4 =',
        ['80', '90', '100', '110'],
        2,
        '25 × 4 = 100.',
      ),
      Q.short(
        'A bus carries 40 students. How many buses are needed for 150 students?',
        '4',
        {
          accepted: ['4', '4 buses'],
          rubric: '3 buses hold 120; one more is needed for the remaining 30.',
          scene: 'The picnic list has 150 names. Each school bus is allowed 40 children. Empty seats on the last bus are fine; leaving anyone behind is not.',
        },
      ),
      Q.mcq(
        'Why do 150 students need 4 buses of 40, not 3?',
        ['3 × 40 = 150', '3 × 40 = 120, so 30 children still need a bus', '4 × 40 = 120', 'Division is not allowed'],
        1,
      ),
      Q.mcq(
        'Which is the same as 12 × 15?',
        ['12 + 15', '180', '27', '120'],
        1,
        '12 × 15 = 180.',
      ),
      Q.short(
        'What is 48 divided by 6?',
        '8',
        { accepted: ['8'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 14, chapterTitle: 'How Big? How Heavy?',
    slug: 'measure', name: 'Weight & Capacity', icon: '⚖️',
    description: 'Balance kilograms with grams and litres with millilitres in kitchen and tank stories.',
    questions: [
      Q.mcq(
        'Which is heavier: 1 kg 200 g or 1500 g?',
        ['1 kg 200 g', '1500 g', 'they are equal', 'cannot say'],
        1,
        {
          scene: 'The kirana shop puts a sack marked 1 kg 200 g on one pan and a 1500 g packet of sugar on the other. The beam slowly tips.',
          explanation: '1 kg 200 g = 1200 g, which is less than 1500 g.',
        },
      ),
      Q.short(
        'A tank holds 5 L. A jug holds 500 mL. How many jugs fill the tank?',
        '10',
        { accepted: ['10', '10 jugs'] },
      ),
      Q.mcq(
        '1 kg equals how many grams?',
        ['100', '500', '1000', '1500'],
        2,
        '1 kilogram = 1000 grams.',
      ),
      Q.mcq(
        '1 litre equals',
        ['100 millilitres', '1000 millilitres', '10 millilitres', '1 millilitre'],
        1,
        {
          scene: 'A 1-litre water bottle is empty. You fill it using a 1000 mL measuring beaker from the science kit, right up to the 1000 mark. It matches the bottle’s shoulder.',
          explanation: '1 L = 1000 mL.',
        },
      ),
      Q.short(
        '1 kg = ____ g.',
        '1000',
        { accepted: ['1000', '1,000', '1000 g'] },
      ),
      Q.mcq(
        'Which usually holds the most water?',
        ['a spoon', 'a mug', 'a bucket', 'a bottle cap'],
        2,
      ),
      Q.short(
        'How many millilitres are in 1 litre?',
        '1000',
        { accepted: ['1000', '1,000', '1000 ml', '1000 mL'], scene: 'The label on a juice carton says 1 L. You want that volume in mL for a recipe.' },
      ),
      Q.mcq(
        '500 g + 500 g =',
        ['1 g', '1 kg', '100 g', '2 kg'],
        1,
        '1000 g = 1 kg.',
      ),
      Q.mcq(
        'Which is the same as 2 L 250 mL?',
        ['225 mL', '2250 mL', '2500 mL', '2025 mL'],
        1,
        '2 L = 2000 mL; plus 250 = 2250 mL.',
      ),
      Q.short(
        'Write 1 kg 200 g as grams only.',
        '1200',
        { accepted: ['1200', '1,200', '1200 g'] },
      ),
    ],
  }),

  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 3, chapterTitle: 'From Tasting to Digesting',
    slug: 'digestion', name: 'Journey of Food', icon: '🍽️',
    description: 'Walk with a bite of food from the tongue to the small intestine.',
    questions: [
      Q.mcq(
        'After the mouth, food next travels down the',
        ['windpipe', 'food pipe (oesophagus)', 'small intestine first', 'blood only'],
        1,
        {
          scene: 'You swallow a soft idli. It does not stay on the tongue. A squeeze in the throat sends it down a food pipe toward the stomach — not into the pipe you breathe through.',
          explanation: 'Mouth → food pipe → stomach → small intestine.',
        },
      ),
      Q.short(
        'Write the watery liquid in the mouth that helps digest starch. One word.',
        'saliva',
        { accepted: ['saliva', 'spit'] },
      ),
      Q.mcq(
        'Glucose is given to a weak person because it',
        ['tastes bitter', 'gives energy quickly', 'cleans the teeth', 'is a vitamin'],
        1,
        'Glucose is absorbed fast and gives energy.',
      ),
      Q.mcq(
        'Talking while chewing food is a bad idea because',
        ['it mixes food better', 'food may go down the wrong way and you can choke', 'it makes saliva sweeter', 'the stomach works faster'],
        1,
        {
          scene: 'At lunch, a child laughs mid-bite and coughs hard. The teacher reminds the class: chew with the mouth fairly closed, and do not chatter with a full mouth.',
          explanation: 'Talking while chewing can send food toward the windpipe.',
        },
      ),
      Q.short(
        'Which organ is the main place where digested food is absorbed? Two words: small intestine',
        'small intestine',
        { accepted: ['small intestine', 'small intestines', 'ileum'] },
      ),
      Q.mcq(
        'The main place where digested food is absorbed is the',
        ['stomach', 'small intestine', 'windpipe', 'liver only'],
        1,
      ),
      Q.short(
        'Write the first stop in the path of food: mouth, food pipe, stomach, small intestine. Which comes first? One word.',
        'mouth',
        { accepted: ['mouth'], scene: 'A poster in the health room shows four boxes: mouth, food pipe, stomach, small intestine.' },
      ),
      Q.mcq(
        'Different tastes (sweet, sour, bitter, salty) are sensed mainly by the',
        ['hair', 'tongue', 'elbow', 'ear'],
        1,
      ),
      Q.mcq(
        'The correct order of food’s journey is',
        ['stomach → mouth → food pipe', 'mouth → food pipe → stomach → small intestine', 'small intestine → mouth → stomach', 'food pipe → tongue → lungs'],
        1,
      ),
      Q.short(
        'The pipe that carries food from the mouth toward the stomach is the food pipe. Another name starts with o. Write oesophagus or food pipe.',
        'food pipe',
        { accepted: ['food pipe', 'oesophagus', 'esophagus', 'gullet'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 4, chapterTitle: 'Mangoes Round the Year',
    slug: 'food-spoil', name: 'Why Food Spoils', icon: '🥭',
    description: 'Find out why mangoes go bad and how pickle, drying and boiling keep food safer.',
    questions: [
      Q.mcq(
        'Food spoils faster when it is kept',
        ['cold and covered', 'warm and uncovered', 'in the fridge', 'dry and sealed'],
        1,
        {
          scene: 'Two cut mangoes sit on the table. One is covered and goes into the fridge. The other stays open near a sunny window. By evening the open one smells sour and has attracted flies.',
          explanation: 'Warmth and open air help microbes grow.',
        },
      ),
      Q.short(
        'Tiny living things that grow on damp food and make it unsafe are called microbes. Write that word.',
        'microbes',
        { accepted: ['microbes', 'microbe', 'germs', 'bacteria'] },
      ),
      Q.mcq(
        'A traditional way to preserve mangoes is',
        ['leaving them in the sun as pickle or aam papad', 'washing them every hour', 'keeping them under a wet cloth only', 'freezing the tree'],
        0,
        'Pickle, aam papad and drying are traditional methods.',
      ),
      Q.mcq(
        'Boiling milk helps to',
        ['add more microbes', 'kill many microbes', 'turn it into pickle', 'remove all cream instantly'],
        1,
        {
          scene: 'Amma boils the morning milk until it rises. She says this keeps it from going sour too soon in the summer heat.',
          explanation: 'Heat kills many microbes.',
        },
      ),
      Q.short(
        'Boiling milk helps to ____ microbes. Write kill or grow.',
        'kill',
        { accepted: ['kill', 'destroy', 'stop'] },
      ),
      Q.mcq(
        'A swollen, smelly tin of food is',
        ['safe if you boil it', 'unsafe and should not be eaten', 'always a sweet', 'proof it is fresh'],
        1,
        'A bulging tin can mean gas from spoilage — do not eat it.',
      ),
      Q.short(
        'Name one traditional mango preserve (pickle or aam papad). Write pickle or aam papad.',
        'pickle',
        { accepted: ['pickle', 'aam papad', 'aampapad', 'aam papad', 'mango pickle'], scene: 'Grandmother slices raw mangoes, salts them, and sets trays in the sun for a chewy sweet sheet.' },
      ),
      Q.mcq(
        'Microbes grow well on food that is',
        ['dry, cold and sealed', 'damp and warm', 'frozen solid always', 'made only of metal'],
        1,
      ),
      Q.mcq(
        'Why do we not eat food that smells rotten?',
        ['It has extra vitamins', 'It may have harmful microbes', 'It is always hotter', 'Rotten means ripe and safe'],
        1,
      ),
      Q.short(
        'Write the fridge’s job in one word: it keeps food ____ (cold / hot).',
        'cold',
        { accepted: ['cold', 'cool', 'chilled'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 5, chapterTitle: 'Seeds and Seeds',
    slug: 'dispersal', name: 'How Seeds Travel', icon: '🌱',
    description: 'Watch seeds hitch rides on wind, water, animals — or burst from a dry pod.',
    questions: [
      Q.mcq(
        'Xanthium seeds with hooks usually travel by',
        ['wind', 'animals', 'water', 'explosion only'],
        1,
        {
          scene: 'After a walk through tall grass, your sweater is full of spiky burrs. Each burr is a seed coat with hooks. They rode on you the way they ride on a cow’s hair.',
          explanation: 'Hooked seeds cling to animals (and clothes).',
        },
      ),
      Q.short(
        'Dandelion’s light, hairy seeds are usually carried by the ____. One word.',
        'wind',
        { accepted: ['wind', 'air'] },
      ),
      Q.mcq(
        'A coconut’s fibrous coat helps it travel by',
        ['sticking to socks', 'floating on water', 'bursting like a cracker', 'flying like a jet'],
        1,
        'Coconuts can float far on rivers and seas.',
      ),
      Q.mcq(
        'A seed that bursts from a dry pod is using',
        ['wind only', 'water only', 'explosion / bursting', 'animals only'],
        2,
        {
          scene: 'In the hot afternoon a dried pea pod suddenly pops and flings seeds across the courtyard. No bird, no breeze — just the snap of the pod.',
          explanation: 'Some plants disperse seeds by bursting.',
        },
      ),
      Q.short(
        'Which large seed is most likely to float far on a river? One word.',
        'coconut',
        { accepted: ['coconut', 'cocoanut'] },
      ),
      Q.mcq(
        'All seeds need a farmer to plant them if they are to grow anywhere.',
        ['Always true', 'False — many seeds travel and grow on their own', 'True only for coconuts', 'True only for wheat'],
        1,
        'Wild plants spread without farmers.',
      ),
      Q.short(
        'Seeds with wings or hair are usually carried by the ____.',
        'wind',
        { accepted: ['wind', 'air'], scene: 'A maple-like winged seed spins down from a tree in the park. A dandelion clock puffs away in the same breeze.' },
      ),
      Q.mcq(
        'Which seed is most likely to float far on a river?',
        ['mustard', 'coconut', 'wheat', 'rajma'],
        1,
      ),
      Q.mcq(
        'Hooked seeds such as xanthium hitch a ride on',
        ['clouds only', 'animal fur or clothes', 'underground trains', 'metal only'],
        1,
      ),
      Q.short(
        'Write the dispersal method for a bursting dry pod. One word: bursting or explosion.',
        'bursting',
        { accepted: ['bursting', 'explosion', 'explosive', 'burst'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 6, chapterTitle: 'Every Drop Counts',
    slug: 'water', name: 'Every Drop Counts', icon: '💧',
    description: 'Fix leaks, catch rooftop rain and treat every litre as treasure.',
    questions: [
      Q.mcq(
        'A tap leaking 2 litres every hour wastes how many litres in 24 hours?',
        ['12', '24', '48', '26'],
        2,
        {
          scene: 'In the school washbasin a tap drips all night and all day. The caretaker times it: about 2 litres every hour, and nobody shuts it for a full day.',
          explanation: '2 × 24 = 48 litres.',
        },
      ),
      Q.short(
        'How many litres does that tap waste in 24 hours?',
        '48',
        { accepted: ['48', '48 litres', '48 L', '48 l'] },
      ),
      Q.mcq(
        'Collecting rain from the roof into a tank is called',
        ['irrigation', 'rainwater harvesting', 'filtration', 'evaporation'],
        1,
        'Rainwater harvesting stores roof runoff.',
      ),
      Q.mcq(
        'Stepwells (baolis) were built in dry regions mainly to',
        ['hide treasure only', 'store water', 'grow rice on the steps', 'race boats'],
        1,
        {
          scene: 'A deep stone well with steps going down sits in a dry town. People once walked down those steps to reach stored water when the rains were few.',
          explanation: 'Baolis stored water in dry regions.',
        },
      ),
      Q.short(
        'Turning off the tap while brushing teeth ____ water. Write saves or wastes.',
        'saves',
        { accepted: ['saves', 'save', 'conserves', 'conserve'] },
      ),
      Q.mcq(
        'Which wastes more water if left as it is?',
        ['a tightly closed tap', 'a dripping tap for a whole day', 'a mug bath', 'a cup of tea'],
        1,
      ),
      Q.short(
        'Write the two-word name for catching roof rain in a tank.',
        'rainwater harvesting',
        { accepted: ['rainwater harvesting', 'rain water harvesting', 'RWH'], scene: 'Pipes from the terrace lead into a closed tank beside the house before the monsoon.' },
      ),
      Q.mcq(
        'A good water-saving habit is',
        ['letting the tap run while soaping utensils', 'using a mug instead of a running tap where you can', 'watering the road at noon every day', 'ignoring leaks'],
        1,
      ),
      Q.mcq(
        'Why is groundwater precious?',
        ['It refills in one minute always', 'It can take a long time to refill if we waste it', 'It is not used by anyone', 'It is only salt water'],
        1,
      ),
      Q.short(
        '2 litres per hour for 24 hours = how many litres?',
        '48',
        { accepted: ['48', '48 litres'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 7, chapterTitle: 'Experiments with Water',
    slug: 'float-sink', name: 'Float, Sink, Dissolve', icon: '🧪',
    description: 'Predict what floats, what sinks, what dissolves — and what salt can do to an egg.',
    questions: [
      Q.mcq(
        'A steel spoon in a glass of water usually',
        ['floats', 'sinks', 'dissolves', 'evaporates'],
        1,
        {
          scene: 'You drop a steel teaspoon into a steel tumbler of water. It does not hover. It goes straight to the bottom with a small clink.',
          explanation: 'A steel spoon is denser than water, so it sinks.',
        },
      ),
      Q.short(
        'Does oil mix completely with water? Write yes or no.',
        'no',
        { accepted: ['no', 'No', 'NO'] },
      ),
      Q.mcq(
        'When salt is stirred into water it',
        ['disappears by magic', 'dissolves', 'floats as a shiny layer', 'turns to ice'],
        1,
        'Salt dissolves; it is still there, mixed in.',
      ),
      Q.mcq(
        'Things that mix uniformly with water are called',
        ['insoluble', 'soluble', 'magnetic', 'opaque'],
        1,
        {
          scene: 'Sugar vanishes into hot tea. Sand in another glass just sits on the floor of the glass. Your teacher writes two labels: soluble and insoluble.',
          explanation: 'Soluble substances dissolve uniformly.',
        },
      ),
      Q.short(
        'Write the word for substances that mix uniformly with water.',
        'soluble',
        { accepted: ['soluble', 'dissolved'] },
      ),
      Q.mcq(
        'An egg that sinks in tap water can float in',
        ['oil-free air only', 'very salty water', 'hot tea only', 'pure ice'],
        1,
        'Salty water is denser, so the egg can float.',
      ),
      Q.short(
        'Will an egg more easily float in tap water or in very salty water? Write salty.',
        'salty',
        { accepted: ['salty', 'salt water', 'very salty water', 'saltwater'], scene: 'You keep adding spoonfuls of salt to a glass until a raw egg lifts off the bottom.' },
      ),
      Q.mcq(
        'Oil poured on water usually',
        ['mixes into one clear liquid', 'forms a separate layer', 'sinks as stones', 'becomes salt'],
        1,
      ),
      Q.mcq(
        'A dry leaf on a puddle often',
        ['sinks at once like iron', 'floats', 'dissolves into sugar', 'turns into salt'],
        1,
      ),
      Q.short(
        'Salt in water: write dissolve or sink as the best verb for what the salt does.',
        'dissolve',
        { accepted: ['dissolve', 'dissolves', 'dissolved'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 10, chapterTitle: 'Walls Tell Stories',
    slug: 'forts', name: 'Fort Features', icon: '🏰',
    description: 'Walk Golconda’s sloped walls and find why bastions, cannons and moats were built.',
    questions: [
      Q.mcq(
        'Bastions on a fort were used mainly to',
        ['grow gardens', 'place cannons and watch enemies', 'store grain only', 'hold festivals'],
        1,
        {
          scene: 'You climb a rounded bulge in Golconda’s wall. From here the guards could see far along two sides at once, and the big guns once sat on this platform.',
          explanation: 'Bastions held cannons and lookouts.',
        },
      ),
      Q.short(
        'A deep wide ditch around a fort is called a ____. One word.',
        'moat',
        { accepted: ['moat', 'ditch'] },
      ),
      Q.mcq(
        'Golconda Fort walls were sloped so that',
        ['rain would never fall', 'cannon balls would glance off more easily', 'people could slide down for fun', 'trees could grow on them'],
        1,
        'A slope helps shots bounce aside rather than punch straight in.',
      ),
      Q.mcq(
        'Thick walls helped a fort by',
        ['keeping it cool only', 'resisting attack and lasting longer', 'attracting tourists in old times', 'storing rain only'],
        1,
        {
          scene: 'Your palm presses stone several metres deep. An old story says enemies tired themselves trying to break this mass, while people inside stayed safer.',
          explanation: 'Massive walls resist attack and last.',
        },
      ),
      Q.short(
        'Write the fort name (one word) near Hyderabad famous for sloped walls and a clapping echo.',
        'Golconda',
        { accepted: ['Golconda', 'Golkonda', 'golconda'] },
      ),
      Q.mcq(
        'Inscriptions and ruins can tell us',
        ['nothing at all', 'who lived in a place and how they fought or built', 'only today’s cricket score', 'the future'],
        1,
      ),
      Q.short(
        'Write bastion or moat: the high rounded part of the wall for guns and watch is a ____.',
        'bastion',
        { accepted: ['bastion', 'bastions'], scene: 'The guide points to a fat corner tower sticking out from the wall, not to the water ditch below.' },
      ),
      Q.mcq(
        'A moat around a fort was meant to',
        ['make entry harder for attackers', 'grow wheat', 'park cars', 'hold ice cream'],
        0,
      ),
      Q.mcq(
        'Why do we say “walls tell stories”?',
        ['Walls can speak Hindi', 'Features and carvings give clues about the past', 'Walls are always new', 'Stories are painted only in books'],
        1,
      ),
      Q.short(
        'Cannon balls glance off more easily when walls are ____. Write sloped or straight-up.',
        'sloped',
        { accepted: ['sloped', 'sloping', 'inclined'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 11, chapterTitle: 'Sunita in Space',
    slug: 'space', name: 'Life in Microgravity', icon: '🚀',
    description: 'Float with Sunita Williams and see how water, tools and drinking change without gravity.',
    questions: [
      Q.mcq(
        'Water floats as blobs in a spacecraft because',
        ['it is soapy', 'there is almost no gravity to pull it down', 'the tank is leaking', 'air is absent'],
        1,
        {
          scene: 'Sunita Williams is an Indian-American astronaut. In her videos, a blob of water hangs in the cabin like a wobbly jewel. On Earth that water would have already run onto the floor.',
          explanation: 'Microgravity means water is not pulled into a glass the usual way.',
        },
      ),
      Q.short(
        'How do astronauts usually drink water in space? Write pouch or straw (or squeeze).',
        'pouch',
        { accepted: ['pouch', 'pouches', 'squeeze', 'straw', 'packet', 'sealed', 'squeeze bottle', 'sealed pouches'] },
      ),
      Q.mcq(
        'On Earth we stay on the ground mainly because of',
        ['magnetism of shoes', 'gravity', 'the colour of soil', 'wind'],
        1,
        'Gravity pulls us toward Earth.',
      ),
      Q.mcq(
        'Sunita Williams is an Indian-American',
        ['ship captain', 'astronaut', 'train driver', 'farmer only'],
        1,
        {
          scene: 'A Class 5 EVS lesson shows photographs of Sunita floating, her hair standing out, tools clipped so they do not drift away. The chapter is named after her trip in space.',
          explanation: 'Sunita Williams is an astronaut.',
        },
      ),
      Q.short(
        'Sunita Williams is an Indian-American ____. One word.',
        'astronaut',
        { accepted: ['astronaut', 'cosmonaut'] },
      ),
      Q.mcq(
        'In space, a loose screwdriver would',
        ['fall straight to the floor', 'float around the cabin', 'sink in a puddle', 'stick only to wood'],
        1,
      ),
      Q.short(
        'Write gravity or floating: on Earth, water sits in a glass because of ____.',
        'gravity',
        { accepted: ['gravity'], scene: 'You tilt a glass and water pours down. In the spacecraft movie, the same tilt does not make a neat stream to the floor.' },
      ),
      Q.mcq(
        'Astronauts drink from closed pouches so that',
        ['drops do not float away and make a mess', 'water becomes solid gold', 'they can boil it in open cups', 'gravity becomes stronger'],
        0,
      ),
      Q.mcq(
        'Hair and arms can hang strangely in space because',
        ['there is almost no weight pulling them down', 'shampoo is different', 'the air is a solid', 'Earth has no gravity ever'],
        0,
      ),
      Q.short(
        'Water in a spacecraft forms round ____. One word (blobs / drops).',
        'blobs',
        { accepted: ['blobs', 'drops', 'globules', 'spheres'] },
      ),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 12, chapterTitle: 'What if it Finishes...?',
    slug: 'fuels', name: 'Fuels that Finish', icon: '⛽',
    description: 'Trace petrol and coal to ancient remains — and choose habits that do not burn the future.',
    questions: [
      Q.mcq(
        'Petrol and diesel come mainly from',
        ['sunlight today', 'petroleum (crude oil)', 'windmills', 'sugarcane only'],
        1,
        {
          scene: 'A long queue at the petrol pump waits while the price board ticks. The chapter asks: this liquid did not grow last week. It formed underground over a time we can barely imagine.',
          explanation: 'Petrol and diesel are obtained from petroleum.',
        },
      ),
      Q.short(
        'Fuels that will not last forever are called ____ resources. Write non-renewable.',
        'non-renewable',
        { accepted: ['non-renewable', 'nonrenewable', 'exhaustible'] },
      ),
      Q.mcq(
        'Coal, petroleum and natural gas take how long to form?',
        ['one week in a factory', 'millions of years', 'one monsoon', 'one school term'],
        1,
        'They are fossil fuels formed over millions of years.',
      ),
      Q.mcq(
        'A cleaner everyday choice is',
        ['idling the car for an hour', 'walking or sharing a bus for a short trip', 'burning more coal at home', 'wasting electricity'],
        1,
        { scene: 'The chapter ends with small habits: a shared ride, a switched-off fan, a walk to the shop.' },
      ),
      Q.mcq('Once petroleum is used up, we can', ['make more in a factory in a week', 'not quickly replace it', 'grow it like spinach', 'download it'], 1),
      Q.short('Coal is a ____ fuel formed from ancient plants.', 'fossil', { accepted: ['fossil', 'fossil fuel'] }),
      Q.mcq('Natural gas is often found', ['only in clouds', 'with petroleum underground', 'in pencil boxes', 'on the Moon’s rivers'], 1),
      Q.short('Saving fuel also means less ____ in the air.', 'smoke', { accepted: ['smoke', 'pollution', 'exhaust'] }),
      Q.mcq('CNG in city buses is used because it is', ['dirtier than coal smoke always', 'cleaner than many older fuels', 'not a fuel', 'made of sand'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'World Around Us', chapterNum: 17, chapterTitle: 'Across the Wall',
    slug: 'gender-sports', name: 'Fair Play for All', icon: '⚽',
    description: 'A girl who wants to play football — and the wall of “this is a boy’s game.”',
    questions: [
      Q.mcq('If a girl wants to play football but is told it is a boy’s game, a fair reply is that', ['only boys have legs', 'skill and practice matter, not this stereotype', 'girls must never run', 'football is illegal for all'], 1, { scene: 'Aanya laces her boots. A grown-up laughs: “Go play with dolls.” Across the wall, the boys’ ground is the only pitch in the neighbourhood.' }),
      Q.mcq('A fixed idea that “only boys can do X” is a gender ____.', ['holiday', 'stereotype', 'fraction', 'fuse'], 1),
      Q.short('A fixed idea that “only boys can do X” is a gender ____.', 'stereotype', { accepted: ['stereotype'] }),
      Q.mcq('Both boys and girls can play basketball well if they', ['are told not to', 'train', 'avoid all sport', 'only study fuels'], 1),
      Q.mcq('Two arguments Aanya can use are that', ['rules of the game do not mention gender, and many women already play for India', 'balls are only for men by science', 'fields must stay empty', 'dolls cancel football'], 0, { scene: 'She names women footballers and asks who made the “rule” that was never in the rulebook.' }),
      Q.short('The sport in the example is ____.', 'football', { accepted: ['football', 'soccer'] }),
      Q.mcq('Keeping girls off the ground is unfair because', ['grounds are public chances to play', 'girls cannot sweat', 'sport is not for health', 'only boys need friends'], 0),
      Q.mcq('Household chores should be', ['only for girls by nature', 'shared, not stuck to one gender', 'banned', 'done only by teachers'], 1),
      Q.short('Write one word for treating boys and girls equally: ____.', 'equality', { accepted: ['equality', 'fairness', 'equity'] }),
      Q.mcq('A “wall” in the chapter is also', ['only bricks', 'a social barrier in the mind and in the neighbourhood', 'a type of coal', 'a tent'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'English', chapterNum: 12, chapterTitle: 'Grammar in Context',
    slug: 'grammar', name: 'Tenses & Agreement', icon: '✍️',
    description: 'Yesterday they played; today they study — tenses and matching verbs.',
    questions: [
      Q.mcq("Yesterday, the children ______ (play) in the park.", ['play', 'played', 'playing', 'plays'], 1, { scene: 'A park diary: “Yesterday we ____. Today we ____ for the test.”' }),
      Q.mcq('Today they ______ (study) for their exams.', ['studied always yesterday', 'are studying / study', 'plays', 'played'], 1),
      Q.short("Fill: They ______ (be) late yesterday. (were)", 'were', { accepted: ['were'] }),
      Q.mcq('She ______ to school every day.', ['go', 'goes', 'going', 'gone'], 1),
      Q.mcq('The children ______ happy. (present)', ['is', 'are', 'am', 'be'], 1, { scene: 'Subject-verb: one child is; many children are.' }),
      Q.short('Past of go is ____.', 'went', { accepted: ['went'] }),
      Q.mcq('“He don’t like tea” should be', ['He doesn’t like tea', 'He don’t likes tea', 'He not like tea', 'He doesn’t likes tea'], 0),
      Q.mcq('We use the past tense for', ['actions that already happened', 'only the future', 'only commands', 'only names'], 0),
      Q.short('Future of go with will: we will ____.', 'go', { accepted: ['go'] }),
      Q.mcq('“I ____ a song tomorrow.”', ['sang', 'will sing', 'sung', 'sings'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'English', chapterNum: 13, chapterTitle: 'Vocabulary Building',
    slug: 'vocabulary', name: 'Word Relationships', icon: '🔤',
    description: 'Synonyms, antonyms and homophones in a sentence.',
    questions: [
      Q.mcq('The knight rode his horse into the', ['night', 'knight', 'write', 'right'], 0, { scene: 'A homophone trap: the dark hours after sunset, not another armoured rider.' }),
      Q.mcq('A synonym for “brave” is', ['cowardly', 'courageous', 'tiny', 'talkative'], 1),
      Q.short('Opposite of hot is ____.', 'cold', { accepted: ['cold'] }),
      Q.mcq('“Their”, “there” and “they’re” are', ['the same word', 'homophones / easily confused', 'only antonyms', 'only verbs'], 1),
      Q.mcq('A synonym is a word that is', ['opposite in meaning', 'similar in meaning', 'always a noun', 'always past tense'], 1, { scene: 'In the margin: happy — glad; big — large; begin — start.' }),
      Q.short('A word that means the opposite is an ____.', 'antonym', { accepted: ['antonym'] }),
      Q.mcq('“Write” and “right” sound', ['different always', 'the same (homophones) but mean different things', 'like numbers', 'like fuels'], 1),
      Q.mcq('Choose the antonym of “kind”', ['cruel', 'gentle', 'helpful', 'caring'], 0),
      Q.short('A similar-meaning word is a ____.', 'synonym', { accepted: ['synonym'] }),
      Q.mcq('“The sun’s ____ hurt his eyes” needs', ['rays', 'raise', 'raze', 'race'], 0),
    ],
  }),
];