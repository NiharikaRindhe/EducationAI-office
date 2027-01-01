import { activity, Q, type ChapterActivity } from './types';

const C = 6 as const;

export const CLASS_6_ACTIVITIES: ChapterActivity[] = [
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 1, chapterTitle: 'Knowing Our Numbers',
    slug: 'numbers', name: 'Rounding & Roman Numerals', icon: '🔢',
    description: 'Indian place value, estimation, rounding large numbers, and Roman numerals.',
    questions: [
      Q.short('Round 4,56,789 to the nearest thousand.', '457000', {
        accepted: ['457000', '4,57,000', '4,57,000', '4 57 000'],
        scene: 'At a wholesale market the crate stamp reads 4,56,789 packets. The clerk must report the count to the nearest thousand.',
        rubric: 'Look at the hundreds digit 7 (≥5), so 4,56,789 rounds up to 4,57,000.',
      }),
      Q.mcq('The place of 5 in 45,67,890 (Indian system) is', ['thousands', 'ten thousands', 'lakhs', 'ten lakhs'], 2, {
        scene: 'A census board in the town hall shows the figure 45,67,890. Meena points to the digit 5.',
        explanation: '45,67,890 is 45 lakh 67 thousand 890, so the 5 is in the lakhs place.',
      }),
      Q.short('Write the Roman numeral for 894.', 'DCCCXCIV', {
        accepted: ['DCCCXCIV', 'dcccxciv', 'DCCC XC IV'],
        scene: 'A museum plaque says a king ruled for 894 days. The curator wants the same number in Roman numerals.',
        rubric: '800 = DCCC, 90 = XC, 4 = IV → DCCCXCIV.',
      }),
      Q.mcq('Write 12,05,000 in the International system.', ['120,500', '1,205,000', '12,050,000', '120,500,000'], 1, {
        scene: 'A Mumbai export invoice shows 12,05,000 kg in the Indian style. A London buyer asks for the same figure with International commas.',
        explanation: '12 lakh 5 thousand = 1,205,000 (one million two hundred five thousand).',
      }),
      Q.mcq('Why is 49 written as XLIX and not IL in Roman numerals?', ['I can be subtracted only from V and X, not from L', 'L is not a Roman symbol', '49 has no Roman form', 'IL is the official form'], 0, {
        scene: 'A stone tablet restorer almost carves IL for year 49. The historian stops her.',
        explanation: 'The subtraction rule allows I only before V and X. 49 = 40 + 9 = XL + IX = XLIX.',
      }),
      Q.short('Estimate 4,567 + 3,210 by rounding each number to the nearest hundred, then add.', '7800', {
        accepted: ['7800', '7,800', '7800'],
        rubric: '4600 + 3200 = 7800.',
      }),
      Q.short('How many 6-digit numbers are there in all?', '900000', {
        accepted: ['900000', '9,00,000', '900,000'],
        scene: 'From the smallest 6-digit number 1,00,000 to the greatest 9,99,999, the class is asked how many such numbers exist.',
        rubric: '9,99,999 − 1,00,000 + 1 = 9,00,000.',
      }),
      Q.mcq('In the International system, 1,000,000 is called', ['one lakh', 'ten lakh', 'one million', 'one crore'], 2, {
        scene: 'Rahul sees 1,000,000 printed on a foreign newspaper. He wonders what Indians would call the same number.',
        explanation: '1,000,000 is one million (International) and ten lakh (Indian).',
      }),
      Q.short('A factory counter shows 9,99,999. What is the next reading, in the Indian system?', '1000000', {
        accepted: ['1000000', '10,00,000', '1,000,000', '1000000'],
        rubric: 'Successor of 9,99,999 is 10,00,000 (ten lakh).',
      }),
      Q.mcq('3,45,678 and 3,54,678 first differ at which place (Indian system)?', ['ones', 'thousands', 'ten thousands', 'lakhs'], 2, {
        scene: 'Two warehouse lots are stamped 3,45,678 and 3,54,678. The clerk must say which place-value digit decides the order.',
        explanation: 'Both start 3,xx,xxx. The ten-thousands digits are 4 and 5, so that place decides: 3,45,678 < 3,54,678.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 3, chapterTitle: 'Playing with Numbers',
    slug: 'hcf-lcm', name: 'Divisibility, HCF & LCM', icon: '🧩',
    description: 'Divisibility rules, primes, prime factors, and HCF/LCM word problems.',
    questions: [
      Q.short('Find the HCF of 18 and 24.', '6', {
        accepted: ['6'],
        scene: 'Two ribbons are 18 cm and 24 cm. Mira wants the longest equal pieces that cut both exactly.',
        rubric: '18 = 2×3², 24 = 2³×3; HCF = 2×3 = 6.',
      }),
      Q.short('Smallest number of flowers for bunches of exactly 6 or exactly 8 with none left over?', '24', {
        accepted: ['24'],
        scene: 'A florist can tie bouquets of 6 roses or 8 roses. She wants the smallest stock that finishes in either size with no leftover flower.',
        rubric: 'LCM of 6 and 8 is 24.',
      }),
      Q.mcq('A number is divisible by 3 if', ['it ends with 0', 'the sum of its digits is divisible by 3', 'it is even', 'it ends with 5'], 1),
      Q.mcq('Which statement about 2 is correct?', ['2 is composite', '2 is the only even prime number', '2 is not prime', 'Every even number is prime'], 1, '2 is prime (only factors 1 and 2) and the only even prime.'),
      Q.short('LCM of 4 and 6 is', '12', { accepted: ['12'] }),
      Q.mcq('A number is divisible by 5 if it ends with', ['2 or 4', '0 or 5', '3 or 6', 'only 1'], 1),
      Q.mcq('The prime factorisation of 12 is', ['2 × 6', '3 × 4', '2 × 2 × 3', '12 × 1 only'], 2, {
        scene: 'Kabir writes factor trees for 12 until every branch is a prime.',
        explanation: '12 = 2 × 2 × 3 = 2² × 3.',
      }),
      Q.mcq('Co-prime numbers have HCF', ['0', '1', 'equal to their LCM', 'always even'], 1),
      Q.short('Is 153 divisible by 9? Write yes or no.', 'yes', {
        accepted: ['yes', 'Yes', 'YES'],
        rubric: '1+5+3=9, which is divisible by 9.',
      }),
      Q.mcq('A number divisible by both 2 and 3 is also divisible by', ['4', '5', '6', '8'], 2, {
        scene: 'Neha checks 72: it is even and 7+2=9, so it is divisible by 2 and by 3.',
        explanation: 'If a number is divisible by 2 and 3, it is divisible by 6 (LCM of 2 and 3).',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 4, chapterTitle: 'Basic Geometrical Ideas',
    slug: 'geometry', name: 'Points, Lines & Shapes', icon: '📏',
    description: 'Identify point, line, ray, line segment, concurrent lines and simple polygons.',
    questions: [
      Q.mcq('I have exactly one endpoint and extend infinitely in one direction. I am a', ['point', 'line', 'ray', 'segment'], 2, {
        scene: 'A torch beam starts at the bulb and travels outward with no end that we can mark.',
        explanation: 'A ray has one endpoint and goes on forever in one direction.',
      }),
      Q.short('A hexagon has how many sides?', '6', { accepted: ['6', 'six'] }),
      Q.mcq('A line segment is best described as', ['infinite in both directions', 'a piece of a line with two endpoints', 'one endpoint only', 'a curved path'], 1, 'A line segment has two endpoints and a definite length.'),
      Q.mcq('Three or more lines meeting at one point are', ['parallel', 'concurrent', 'perpendicular', 'equal'], 1),
      Q.short('A closed shape with 5 sides is a', 'pentagon', { accepted: ['pentagon', 'Pentagon'] }),
      Q.mcq('Two lines in a plane that never meet are', ['intersecting', 'concurrent', 'parallel', 'a ray pair'], 2),
      Q.short('How many endpoints does a line have?', '0', {
        accepted: ['0', 'zero', 'none', 'no endpoints'],
        scene: 'The teacher draws a straight line across the board with arrows on both ends.',
        rubric: 'A line extends infinitely both ways, so it has no endpoints.',
      }),
      Q.mcq('An angle is formed by', ['two rays with a common endpoint', 'three parallel lines', 'one point only', 'a circle’s radius alone'], 0),
      Q.mcq('A triangle is a polygon with', ['2 sides', '3 sides', '4 sides', '6 sides'], 1, {
        scene: 'Rina traces a closed path with three straight sticks on the floor.',
        explanation: 'A triangle is a 3-sided polygon.',
      }),
      Q.short('The common endpoint of the two rays of an angle is called the', 'vertex', { accepted: ['vertex', 'Vertex'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 5, chapterTitle: 'Understanding Elementary Shapes',
    slug: 'shapes', name: 'Classify Shapes', icon: '🔺',
    description: 'Classify angles, triangles and quadrilaterals by sides and angle measures.',
    questions: [
      Q.mcq('A triangle with all sides equal is', ['scalene', 'isosceles', 'equilateral', 'right-angled only'], 2),
      Q.short('A right angle measures how many degrees?', '90', { accepted: ['90', '90°', '90 degrees'] }),
      Q.mcq('A rectangle always has', ['only one right angle', 'four right angles', 'no equal sides', 'three acute angles'], 1, {
        scene: 'A classroom door frame looks like a rectangle. Sana counts the corner angles with a protractor.',
        explanation: 'Each corner of a rectangle is 90°.',
      }),
      Q.mcq('Two lines that meet at 90° are', ['parallel', 'perpendicular', 'curved', 'skew and never meet in a plane'], 1),
      Q.short('An acute angle is less than how many degrees?', '90', { accepted: ['90', '90°', '90 degrees'] }),
      Q.mcq('A scalene triangle has', ['all sides equal', 'two sides equal', 'all sides of different lengths', 'all angles 90°'], 2),
      Q.mcq('An obtuse angle measures', ['exactly 90°', 'less than 90°', 'between 90° and 180°', 'exactly 180°'], 2, {
        scene: 'The hands of a clock at 4:00 form an angle bigger than a corner of a book but less than a straight line.',
        explanation: 'Obtuse angles are greater than 90° and less than 180°.',
      }),
      Q.short('How many degrees is a straight angle?', '180', { accepted: ['180', '180°', '180 degrees'] }),
      Q.mcq('A square is a special rectangle because', ['it has no right angles', 'all four sides are equal and all angles are 90°', 'it has only three sides', 'its diagonals are unequal'], 1),
      Q.short('A triangle with one 90° angle is called a', 'right-angled triangle', {
        accepted: ['right-angled triangle', 'right triangle', 'right angled triangle', 'right-angled', 'right angle triangle'],
        scene: 'A set-square on the desk has one corner that matches the corner of the notebook.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 6, chapterTitle: 'Integers',
    slug: 'integers', name: 'Positive & Negative', icon: '➖',
    description: 'Integers on the number line, comparison, and simple addition and subtraction.',
    questions: [
      Q.short('The temperature is 5°C and falls by 8°C. What is the new temperature?', '-3', {
        accepted: ['-3', '−3', '-3°C', '−3°C', '-3 C'],
        scene: 'At dawn the school garden thermometer reads 5°C. By evening it has dropped 8 degrees.',
        rubric: '5 − 8 = −3.',
      }),
      Q.mcq('Which is smaller?', ['−2', '0', '3', '1'], 0, 'On the number line, numbers to the left are smaller. −2 is left of 0, 1 and 3.'),
      Q.short('The additive inverse of 7 is', '-7', { accepted: ['-7', '−7'] }),
      Q.mcq('On the number line, −15 compared with −4 is', ['to the right of −4', 'to the left of −4', 'at the same point', 'greater than 0'], 1, {
        scene: 'A winter chart marks −4°C in Delhi and −15°C in Leh.',
        explanation: '−15 is further left, so it is smaller than −4.',
      }),
      Q.short('Compute: −6 + 10', '4', { accepted: ['4', '+4'] }),
      Q.mcq('The integer just to the left of −3 is', ['−2', '−4', '0', '3'], 1),
      Q.mcq('Which set lists integers only?', ['1, 2, ½', '−3, 0, 4', '0.5, 1, 2', 'π, 2, 3'], 1),
      Q.short('Compute: 4 − 9', '-5', { accepted: ['-5', '−5'] }),
      Q.mcq('The opposite of −12 is', ['−12', '12', '0', '1/12'], 1, {
        scene: 'A lift goes 12 floors below ground (written −12). Going the same distance the other way from 0 is the opposite integer.',
        explanation: 'The additive inverse (opposite) of −12 is 12.',
      }),
      Q.mcq('Which is true?', ['−7 > −2', '−7 < −2', '−7 = −2', '−7 > 0'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 7, chapterTitle: 'Fractions',
    slug: 'fractions', name: 'Unlike Denominators', icon: '🍕',
    description: 'Compare, simplify and add fractions, including unlike denominators.',
    questions: [
      Q.short('Solve and simplify: 2/3 + 1/4', '11/12', {
        accepted: ['11/12', '11 / 12'],
        scene: 'A pizza is cut so Ravi eats 2/3 and later 1/4 of another equal pizza is left on a plate. How much pizza is that altogether?',
        rubric: 'LCM of 3 and 4 is 12: 8/12 + 3/12 = 11/12.',
      }),
      Q.mcq('Compare 3/4 and 2/3 by writing both with denominator 12. The larger fraction is', ['2/3', '3/4', 'they are equal', 'cannot say'], 1, '3/4 = 9/12 and 2/3 = 8/12, so 3/4 is larger.'),
      Q.short('5/10 in lowest terms is', '1/2', { accepted: ['1/2', '½', '1 / 2'] }),
      Q.mcq('A proper fraction is one that is', ['greater than 1', 'equal to 1', 'less than 1', 'always a whole number'], 2, {
        scene: 'Sana has 3 of 8 equal chocolate squares. 3/8 is less than a whole bar.',
        explanation: 'In a proper fraction the numerator is smaller than the denominator.',
      }),
      Q.short('What is 3/5 of 20?', '12', { accepted: ['12'] }),
      Q.mcq('Which pair are equivalent fractions?', ['1/2 and 2/4', '1/2 and 2/3', '2/3 and 3/2', '3/4 and 4/3'], 0),
      Q.mcq('An improper fraction is', ['3/5', '7/4', '1/8', '2/9'], 1),
      Q.short('Write 9/4 as a mixed number.', '2 1/4', {
        accepted: ['2 1/4', '2¼', '2 1 / 4', '9/4 = 2 1/4'],
        scene: 'Four friends share 9 equal sandwiches by quarters. How many whole sandwiches and leftover quarters is that?',
      }),
      Q.mcq('To add 1/6 and 1/3 first write 1/3 as', ['1/6', '2/6', '3/6', '1/9'], 1, {
        scene: 'A juice glass is 1/6 full; someone pours another 1/3. You need a common denominator.',
        explanation: '1/3 = 2/6, then 1/6 + 2/6 = 3/6 = 1/2.',
      }),
      Q.mcq('Which fraction lies between 0 and 1?', ['5/4', '3/2', '2/5', '7/3'], 2),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 9, chapterTitle: 'Data Handling',
    slug: 'data', name: 'Pictographs & Bar Graphs', icon: '📊',
    description: 'Read pictographs, tally charts and bar graphs and use frequency and scale.',
    questions: [
      Q.short('One 🍎 = 4 students. Five apples mean how many students?', '20', {
        accepted: ['20'],
        scene: 'The class pictograph key says one apple drawing stands for 4 children who chose fruit at lunch. There are five apple drawings for Monday.',
      }),
      Q.mcq('The bar that is tallest on a bar graph shows the', ['smallest value', 'greatest value', 'average only', 'title'], 1),
      Q.mcq('A tally of 7 is shown as', ['seven separate lines only', 'one bundle of 5 plus two marks', 'one bundle of 10 minus 3', 'a single long bar'], 1, {
        scene: 'During a traffic survey, Tara counts 7 red cars. She uses the 5-bar tally method.',
        explanation: 'Tally marks group every five as four uprights and a diagonal.',
      }),
      Q.short('The number of times an item occurs is its', 'frequency', { accepted: ['frequency', 'Frequency'] }),
      Q.mcq('A pictograph needs a', ['key / scale', 'protractor', 'compass only', 'cube'], 0),
      Q.mcq('In a bar graph, the bars are usually', ['of unequal width and no gaps needed', 'of equal width with equal gaps', 'circles', 'always horizontal only'], 1),
      Q.short('Favourite sports: Cricket 12, Football 8, Kho-kho 5. How many students were asked in all?', '25', {
        accepted: ['25'],
        scene: 'A table on the board lists votes for three sports after a class poll.',
      }),
      Q.mcq('If one ⭐ = 10 books, then 3½ stars mean', ['13 books', '30 books', '35 books', '3 books'], 2),
      Q.short('In the sports poll (Cricket 12, Football 8, Kho-kho 5), which sport has the highest frequency? Write the name.', 'Cricket', { accepted: ['Cricket', 'cricket'] }),
      Q.mcq('Data organised in a table is easier to read because', ['it hides the numbers', 'it groups values so we can compare frequencies', 'it replaces graphs forever', 'it uses only Roman numerals'], 1, {
        scene: 'Raw votes are a messy list. The teacher makes columns: Sport | Tally | Number.',
        explanation: 'A frequency table organises raw data for graphs and comparison.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 10, chapterTitle: 'Mensuration',
    slug: 'mensuration', name: 'Perimeter & Area', icon: '📐',
    description: 'Perimeter and area of rectangles, squares and simple closed paths.',
    questions: [
      Q.short('Perimeter of a 12 cm by 7 cm rectangle.', '38', {
        accepted: ['38', '38 cm', '38cm'],
        scene: 'A photo frame is 12 cm long and 7 cm wide. You need ribbon for the outer edge.',
        rubric: '2 × (12 + 7) = 38 cm.',
      }),
      Q.short('Area of a square of side 9 cm.', '81', { accepted: ['81', '81 cm²', '81 sq cm', '81 cm2'] }),
      Q.mcq('Perimeter is measured in', ['square units only', 'cubic units only', 'units of length (cm, m, …)', 'degrees'], 2, 'Perimeter is a length; area uses square units.'),
      Q.short('Area of a rectangle = length × ____. Write the missing word.', 'breadth', { accepted: ['breadth', 'width', 'breadth or width'] }),
      Q.mcq('A square of perimeter 20 cm has side', ['4 cm', '5 cm', '10 cm', '20 cm'], 1),
      Q.mcq('Area of a 10 cm by 4 cm rectangle is', ['14 cm²', '40 cm²', '28 cm²', '8 cm²'], 1, {
        scene: 'A bookmark is 10 cm long and 4 cm wide. You need its paper area.',
        explanation: '10 × 4 = 40 cm².',
      }),
      Q.mcq('If you walk all around a 6 m square garden, the distance is', ['6 m', '12 m', '24 m', '36 m'], 2),
      Q.short('A square has area 64 cm². What is its side in cm?', '8', { accepted: ['8', '8 cm', '8cm'] }),
      Q.mcq('Which statement is true?', ['Two shapes with the same perimeter always have the same area', 'Perimeter is the boundary length; area is the space inside', 'Area is always larger than perimeter', 'Squares have no perimeter'], 1, {
        scene: 'A 1×6 rectangle and a 2×5 rectangle can have different areas but you still measure around the edge the same way.',
        explanation: 'Same perimeter does not force the same area.',
      }),
      Q.mcq('Units for area include', ['cm and m', 'cm² and m²', 'only kg', 'only litres'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 13, chapterTitle: 'Symmetry',
    slug: 'symmetry', name: 'Lines of Symmetry', icon: '🦋',
    description: 'Count lines of symmetry in polygons and letters and use the idea of a mirror line.',
    questions: [
      Q.mcq('An equilateral triangle has how many lines of symmetry?', ['1', '2', '3', '0'], 2),
      Q.mcq('A scalene triangle has how many lines of symmetry?', ['3', '2', '1', '0'], 3, {
        scene: 'Three sticks of lengths 5 cm, 6 cm and 8 cm form a triangle. No side matches another.',
        explanation: 'A scalene triangle has no equal sides and no line of symmetry.',
      }),
      Q.short('A circle has how many lines of symmetry? Write infinite or a number.', 'infinite', { accepted: ['infinite', 'infinitely', 'infinitely many', 'unlimited', 'infinity'] }),
      Q.mcq('Which letter has a horizontal line of symmetry?', ['A', 'B', 'J', 'L'], 1),
      Q.mcq('Reflection symmetry is the same idea as', ['a mirror line', 'a rotation of 1° only', 'a translation only', 'changing size'], 0),
      Q.mcq('A square has how many lines of symmetry?', ['1', '2', '3', '4'], 3, {
        scene: 'Fold a square paper: two midlines and two diagonals all match the halves.',
        explanation: 'A square has 4 lines of symmetry.',
      }),
      Q.short('How many lines of symmetry does an isosceles triangle (exactly two sides equal) usually have?', '1', { accepted: ['1', 'one'] }),
      Q.mcq('Which capital letter has a vertical line of symmetry?', ['F', 'N', 'A', 'J'], 2),
      Q.short('A rectangle that is not a square has how many lines of symmetry?', '2', { accepted: ['2', 'two'] }),
      Q.mcq('The dotted fold that makes two halves match is called a', ['chord', 'line of symmetry', 'radius', 'diagonal only when curved'], 1, {
        scene: 'A butterfly drawing is folded along its body; the wings match.',
        explanation: 'That fold is a line (axis) of symmetry.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 14, chapterTitle: 'Practical Geometry',
    slug: 'constructions', name: 'Constructions', icon: '✏️',
    description: 'Use compass, ruler and protractor to construct lines, circles and angle copies.',
    questions: [
      Q.mcq('To draw a circle you need a', ['protractor only', 'compass', 'set square only', 'calculator'], 1),
      Q.mcq('A perpendicular bisector of a segment', ['cuts it into two equal parts at 90°', 'is always parallel to it', 'touches only one endpoint', 'has to be shorter than 1 cm'], 0, {
        scene: 'You open a compass more than half of AB, draw arcs from A and B, and join the crossings.',
        explanation: 'The perpendicular bisector meets the segment at its midpoint at right angles.',
      }),
      Q.short('We measure angles with a', 'protractor', { accepted: ['protractor', 'Protractor'] }),
      Q.mcq('The radius of a circle is', ['twice the diameter', 'half the diameter', 'equal to the circumference', 'always 1 cm'], 1),
      Q.mcq('To copy an angle exactly you should use', ['a ruler alone', 'a compass and ruler', 'only freehand sketching', 'an eraser only'], 1, 'A ruler alone cannot copy an angle’s opening; compass + ruler (or protractor) can.'),
      Q.short('The distance from the centre of a circle to a point on it is the', 'radius', { accepted: ['radius', 'Radius'] }),
      Q.mcq('A line perpendicular to a given line at a point on it makes an angle of', ['45°', '60°', '90°', '180°'], 2, {
        scene: 'From a point P on line l you construct a line standing “upright” on l.',
        explanation: 'Perpendicular means 90°.',
      }),
      Q.mcq('The instrument used to draw a long straight line is a', ['compass', 'ruler / scale', 'divider only', 'protractor only'], 1),
      Q.short('A complete turn around a point measures how many degrees?', '360', { accepted: ['360', '360°', '360 degrees'] }),
      Q.mcq('When you construct 60° with compass and ruler, you are really constructing', ['an equilateral triangle’s angle', 'a right angle first', 'a reflex angle', 'a circle’s diameter only'], 0, {
        scene: 'Two arcs of the same radius meet; joining the points makes an equilateral triangle.',
        explanation: 'Each angle of an equilateral triangle is 60°.',
      }),
    ],
  }),

  activity({
    classNum: C, subject: 'Science', chapterNum: 1, chapterTitle: 'Components of Food',
    slug: 'nutrients', name: 'Nutrients & Tests', icon: '🥗',
    description: 'Nutrients, food tests (iodine–starch) and deficiency diseases.',
    questions: [
      Q.mcq('Iodine solution turns blue-black in the presence of', ['protein', 'fat', 'starch', 'vitamin C'], 2, {
        scene: 'In the lab, a drop of iodine falls on a slice of boiled potato. The spot turns blue-black.',
        explanation: 'Iodine is a test for starch.',
      }),
      Q.short('Scurvy is caused by a lack of which vitamin?', 'Vitamin C', { accepted: ['Vitamin C', 'vitamin C', 'C', 'ascorbic acid'] }),
      Q.mcq('Proteins mainly help the body to', ['store extra water only', 'build and repair tissues', 'carry iodine colour', 'block sunlight'], 1),
      Q.short('A diet that has all nutrients in the right amounts is called a', 'balanced diet', { accepted: ['balanced diet', 'balanced', 'a balanced diet'] }),
      Q.mcq('Which food is a good source of fats?', ['cucumber', 'ghee / nuts', 'salt', 'water'], 1),
      Q.mcq('Anaemia is linked to a deficiency of', ['iodine', 'iron', 'vitamin D only', 'fibre only'], 1, {
        scene: 'A doctor tells a tired student that the blood is not carrying enough oxygen, often from too little iron.',
        explanation: 'Iron is needed for haemoglobin; its lack can cause anaemia.',
      }),
      Q.short('Night blindness is linked to a lack of which vitamin?', 'Vitamin A', { accepted: ['Vitamin A', 'vitamin A', 'A', 'retinol'] }),
      Q.mcq('The copper sulphate and caustic soda test (with a violet colour) is used for', ['fats', 'proteins', 'starch', 'water'], 1),
      Q.mcq('Dietary fibres (roughage) help mainly to', ['colour the blood', 'move food through the gut', 'replace all proteins', 'store vitamins in fat only'], 1, {
        scene: 'A meal of whole grains and vegetables keeps the digestive tract working smoothly.',
        explanation: 'Fibre is not digested for energy but helps bowel movement.',
      }),
      Q.short('Name the nutrient that is the body’s main source of energy in a rice-and-roti meal.', 'carbohydrates', { accepted: ['carbohydrates', 'carbohydrate', 'carbs', 'starch'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 2, chapterTitle: 'Sorting Materials into Groups',
    slug: 'materials', name: 'Sort the Materials', icon: '📦',
    description: 'Group materials as soluble/insoluble, transparent/opaque, hard/soft and lustrous.',
    questions: [
      Q.mcq('Wood is', ['transparent', 'translucent', 'opaque', 'invisible'], 2, {
        scene: 'You hold a wooden board in front of a lamp. No clear window of light comes through.',
        explanation: 'Opaque materials do not let light pass through.',
      }),
      Q.mcq('Sugar stirred into water', ['stays as grains at the bottom always', 'dissolves (is soluble)', 'turns the water into wood', 'becomes opaque metal'], 1),
      Q.short('Materials that allow light to pass clearly are called', 'transparent', { accepted: ['transparent', 'Transparent'] }),
      Q.mcq('Which is insoluble in water?', ['salt', 'sugar', 'sand', 'lemon juice'], 2),
      Q.mcq('Metals are generally', ['dull and powdery', 'hard and shiny (lustrous)', 'always liquid at room temperature', 'transparent like glass'], 1, {
        scene: 'A new steel spoon gleams; a wooden spoon does not shine in the same way.',
        explanation: 'Lustrous means shiny; most metals are hard and lustrous.',
      }),
      Q.short('Oiled paper that lets some light through, but not a clear view, is', 'translucent', { accepted: ['translucent', 'Translucent'] }),
      Q.mcq('Which object is hard compared with a sponge?', ['cotton wool', 'an iron nail', 'a foam pillow', 'a balloon'], 1),
      Q.mcq('Grouping materials helps us', ['waste more of them', 'study and use them more easily', 'stop all experiments', 'make them all metals'], 1),
      Q.short('A material that does not dissolve in water is called', 'insoluble', {
        accepted: ['insoluble', 'insoluble in water'],
        scene: 'Chalk powder is shaken in a glass of water. After rest, white powder still sits at the bottom.',
      }),
      Q.mcq('Glass window panes are useful because glass is mostly', ['opaque', 'transparent', 'magnetic', 'soluble in rain'], 1, {
        scene: 'Sunlight fills the classroom through the windows while the wooden door blocks the view.',
        explanation: 'Transparent glass lets light (and a clear view) through.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 3, chapterTitle: 'Separation of Substances',
    slug: 'separation', name: 'Choose the Method', icon: '🌾',
    description: 'Choose threshing, winnowing, filtration, evaporation, sieving or handpicking for a mixture.',
    questions: [
      Q.mcq('Sand and water are best separated by', ['threshing', 'filtration', 'winnowing', 'handpicking only'], 1, {
        scene: 'After a garden experiment, a beaker holds muddy sand settled in water. The teacher points to a filter paper and funnel.',
        explanation: 'Filtration lets water through and holds back sand.',
      }),
      Q.mcq('Husk is removed from grain by', ['filtration', 'winnowing', 'evaporation', 'sieving metal'], 1),
      Q.mcq('Salt is obtained from sea water mainly by', ['winnowing', 'evaporation', 'handpicking crystals from waves', 'threshing'], 1, {
        scene: 'Shallow pans of sea water dry in the sun at a salt farm. White crystals remain.',
        explanation: 'Water evaporates; salt is left behind.',
      }),
      Q.short('Separating tea leaves from prepared tea uses a', 'strainer', { accepted: ['strainer', 'sieve', 'filter', 'tea strainer'] }),
      Q.mcq('Threshing is used to', ['filter muddy water', 'beat grain to separate it from stalks', 'evaporate salt', 'churn butter'], 1),
      Q.short('The method that uses wind to blow away lighter husk is', 'winnowing', { accepted: ['winnowing', 'Winnowing'] }),
      Q.mcq('Sieving is useful when particles', ['are all the same size', 'differ in size', 'are all dissolved', 'are only gases'], 1),
      Q.mcq('Handpicking works best when', ['the unwanted pieces look different and are few', 'everything is a solution', 'you need a magnet only', 'the mixture is steam'], 0, {
        scene: 'A plate of rice has a few small stones. You pick the stones out by hand.',
        explanation: 'Handpicking needs a visible difference and a small amount of impurity.',
      }),
      Q.short('Common salt dissolved in water can be recovered by', 'evaporation', { accepted: ['evaporation', 'heating / evaporation', 'evaporating the water'] }),
      Q.mcq('Churning cream separates', ['sand from water', 'butter from curd/cream', 'husks from grain by wind', 'iron from sand with a sieve only'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 4, chapterTitle: 'Getting to Know Plants',
    slug: 'plants', name: 'Herbs, Shrubs & Roots', icon: '🌿',
    description: 'Herbs, shrubs and trees; tap vs fibrous roots; leaf veins and flower parts.',
    questions: [
      Q.short('A plant with a green, tender, weak stem is a', 'herb', {
        accepted: ['herb', 'Herb'],
        scene: 'Mint in a kitchen pot has a soft green stem you can pinch easily, unlike a woody rose bush.',
      }),
      Q.mcq('A tap root is found in', ['grass', 'wheat', 'mustard / mango seedling', 'onion'], 2),
      Q.mcq('Shrubs are typically', ['very tall trees with one thick trunk only', 'medium-sized plants with woody stems branching near the ground', 'plants with no stem', 'only water plants'], 1, {
        scene: 'In the school garden, a rose bush branches from near the soil and is shorter than the neem tree.',
        explanation: 'Shrubs are bushy, woody and of medium height.',
      }),
      Q.short('The colourful part of a flower that attracts insects is the', 'petal', { accepted: ['petal', 'petals'] }),
      Q.mcq('Veins in a leaf help to', ['transport water and food', 'make the leaf smell', 'only decorate it', 'produce seeds'], 0),
      Q.mcq('Fibrous roots are typical of', ['mango', 'mustard', 'grass and wheat', 'pea only'], 2),
      Q.short('The part of the stamen that holds pollen is the', 'anther', { accepted: ['anther', 'Anther'] }),
      Q.mcq('Parallel venation is seen in', ['a mango leaf', 'a grass leaf', 'a rose leaf', 'a peepal leaf'], 1, {
        scene: 'Hold a grass blade to the light: many veins run side by side from base to tip.',
        explanation: 'Monocots like grass show parallel venation.',
      }),
      Q.mcq('A tree usually has', ['a soft, green, short stem', 'a thick woody trunk', 'no roots', 'flowers but never leaves'], 1),
      Q.short('The female part of a flower (stigma, style, ovary) is the', 'pistil', { accepted: ['pistil', 'carpel', 'Pistil', 'gynoecium'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 6, chapterTitle: 'Motion and Measurement of Distances',
    slug: 'motion', name: 'Motion & SI Units', icon: '📏',
    description: 'Types of motion and SI length conversions (km, m, cm).',
    questions: [
      Q.short('Convert 4.5 kilometres into metres.', '4500', {
        accepted: ['4500', '4,500', '4500 m', '4 500'],
        scene: 'A milestone says the next village is 4.5 km away. You want the same distance in metres.',
        rubric: '1 km = 1000 m, so 4.5 × 1000 = 4500 m.',
      }),
      Q.mcq('The motion of a child on a swing is', ['rectilinear only', 'periodic', 'random only', 'not motion'], 1, {
        scene: 'On the playground a swing goes to and fro, repeating its path after equal times.',
        explanation: 'Motion that repeats at regular intervals is periodic (here also oscillatory).',
      }),
      Q.mcq('The SI unit of length is the', ['centimetre', 'metre', 'kilometre only', 'foot'], 1),
      Q.short('Motion along a straight line is called', 'rectilinear', { accepted: ['rectilinear', 'rectilinear motion', 'linear', 'linear motion'] }),
      Q.mcq('A spinning top shows', ['only rectilinear motion', 'rotational motion', 'no motion', 'only sound'], 1),
      Q.mcq('Which is suitable to measure the length of a curved thread?', ['a metre rod laid once in a straight line only', 'a thread that you then stretch along a scale', 'a clock', 'a thermometer'], 1),
      Q.short('How many centimetres are there in 1 metre?', '100', { accepted: ['100', '100 cm'] }),
      Q.mcq('The motion of a vehicle on a straight road is mainly', ['circular', 'rectilinear', 'periodic like a swing only', 'rotational only'], 1, {
        scene: 'A bus travels along a straight highway without turning.',
        explanation: 'Straight-line motion is rectilinear.',
      }),
      Q.mcq('An object is in motion if it', ['changes position with time relative to a reference', 'is always at rest', 'never changes place', 'has no speed'], 0),
      Q.short('The motion of the hands of a clock is an example of', 'periodic', { accepted: ['periodic', 'periodic motion', 'circular', 'circular and periodic'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 7, chapterTitle: 'The Living Organisms — Characteristics and Habitats',
    slug: 'habitat', name: 'Living Things & Habitats', icon: '🦎',
    description: 'Life processes and adaptations of organisms to their habitats.',
    questions: [
      Q.mcq('A cactus lives in a', ['pond', 'desert', 'deep ocean', 'polar ice only'], 1, {
        scene: 'A plant with spines instead of broad leaves stores water in a thick stem under a hot, dry sky.',
        explanation: 'Cactus is adapted to a desert habitat.',
      }),
      Q.mcq('Living things typically', ['never grow', 'grow, respire and respond to stimuli', 'are only made of plastic', 'cannot reproduce'], 1),
      Q.short('The place where an organism lives is its', 'habitat', { accepted: ['habitat', 'Habitat'] }),
      Q.mcq('Fish have gills to', ['walk on land', 'breathe in water', 'fly', 'make nests'], 1),
      Q.mcq('A polar bear’s thick fur is', ['an adaptation to cold', 'used only for flying', 'proof it lives in a desert', 'unrelated to climate'], 0, {
        scene: 'In an Arctic photo, a polar bear’s dense coat keeps body heat in icy wind.',
        explanation: 'Thick fur is a cold-climate adaptation.',
      }),
      Q.short('Organisms that cannot make their own food and eat plants or animals are', 'heterotrophs', { accepted: ['heterotrophs', 'heterotroph', 'consumers', 'animals'] }),
      Q.mcq('A mountain goat’s strong hooves help it', ['swim in the deep sea', 'climb rocky slopes', 'photosynthesise', 'live only in deserts'], 1),
      Q.mcq('Respiration in living organisms is', ['the release of energy from food inside cells', 'the same as photosynthesis', 'found only in plants', 'a kind of habitat'], 0),
      Q.short('The surroundings that affect an organism, together with other living things, make its', 'environment', {
        accepted: ['environment', 'Environment'],
        scene: 'A pond has water, mud, sunlight, fish, insects and weeds all interacting.',
      }),
      Q.mcq('Biotic components of a habitat include', ['rocks and air only', 'plants and animals', 'only temperature', 'only soil minerals'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 8, chapterTitle: 'Water',
    slug: 'water-cycle', name: 'Water Cycle & Drought', icon: '💧',
    description: 'States of water, the water cycle, floods, drought and careful use of groundwater.',
    questions: [
      Q.mcq('Water changing to vapour is', ['freezing', 'evaporation', 'condensation only', 'melting'], 1, {
        scene: 'A wet school courtyard dries in the afternoon sun though nobody mops it.',
        explanation: 'Liquid water becomes vapour by evaporation.',
      }),
      Q.mcq('Clouds form when water vapour', ['freezes into rocks', 'condenses into tiny droplets', 'turns into oxygen', 'disappears forever'], 1),
      Q.short('A long period with little or no rain is a', 'drought', { accepted: ['drought', 'Drought'] }),
      Q.mcq('Floods can happen when', ['there is no rain for years', 'heavy rain and rivers overflow', 'all taps are closed', 'deserts expand overnight'], 1),
      Q.mcq('Groundwater should be used carefully because', ['it refills instantly no matter how much we pump', 'it is limited and recharges slowly', 'it is not water', 'rain never reaches the ground'], 1, {
        scene: 'A village well goes deeper each summer as more motors run.',
        explanation: 'Aquifers recharge slowly; overuse causes shortage.',
      }),
      Q.short('The continuous movement of water from earth to air and back is the', 'water cycle', { accepted: ['water cycle', 'hydrological cycle', 'the water cycle'] }),
      Q.mcq('Ice is water in the', ['gaseous state', 'liquid state', 'solid state', 'plasma state'], 2),
      Q.mcq('Rainwater harvesting means', ['wasting rain in drains on purpose', 'collecting and storing rain for later use', 'stopping all clouds', 'using only bottled water'], 1, {
        scene: 'Pipes from a roof lead rain into a tank beside the house.',
        explanation: 'Harvesting stores rain instead of letting it all run off.',
      }),
      Q.short('Water vapour changing to liquid on a cold glass is', 'condensation', { accepted: ['condensation', 'Condensation'] }),
      Q.mcq('Transpiration is the loss of water from', ['only oceans', 'plant leaves as vapour', 'melting glaciers only', 'underground rocks as lava'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 11, chapterTitle: 'Fun with Magnets',
    slug: 'magnets', name: 'Poles & Attraction', icon: '🧲',
    description: 'Magnetic poles, attraction and repulsion, compasses and magnetic materials.',
    questions: [
      Q.mcq('A freely hanging magnet comes to rest in the', ['east–west direction', 'north–south direction', 'up–down only', 'random direction always'], 1, {
        scene: 'A bar magnet hung from a thread slowly settles with one end pointing toward the north of the playground.',
        explanation: 'A freely suspended magnet aligns roughly north–south.',
      }),
      Q.mcq('Like poles of two magnets', ['attract', 'repel', 'disappear', 'become copper'], 1),
      Q.short('The ends of a magnet are called', 'poles', { accepted: ['poles', 'magnetic poles', 'north and south poles'] }),
      Q.mcq('Which is attracted by a magnet?', ['wood', 'plastic', 'iron nail', 'rubber band'], 2),
      Q.mcq('A compass needle is', ['a piece of wood', 'a small magnet', 'an insulator wire', 'a plastic string'], 1, {
        scene: 'Scouts open a compass: the painted needle swings and then points north.',
        explanation: 'The needle is a magnetised pointer.',
      }),
      Q.short('Opposite poles of two magnets', 'attract', { accepted: ['attract', 'attraction', 'attract each other'] }),
      Q.mcq('Which is a magnetic material?', ['nickel', 'paper', 'glass', 'plastic comb'], 0),
      Q.mcq('If you cut a bar magnet in half you get', ['one north piece and one south piece with no poles', 'two smaller magnets, each with both poles', 'no magnetism', 'only a south pole'], 1),
      Q.short('The pole that points toward the geographic north is the magnet’s', 'north pole', {
        accepted: ['north pole', 'north', 'N-pole', 'north-seeking pole'],
        scene: 'The end of the hanging magnet that faces the Earth’s north is painted red in the kit.',
      }),
      Q.mcq('Magnets can lose strength if', ['stored in pairs with keepers as taught', 'heated strongly, dropped or hammered', 'kept away from phones only', 'used as a compass once'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 12, chapterTitle: 'Air Around Us',
    slug: 'air', name: 'What’s in Air?', icon: '🌬️',
    description: 'Air as a mixture, oxygen, carbon dioxide, the atmosphere and wind.',
    questions: [
      Q.mcq('The gas we need to breathe is', ['nitrogen only', 'oxygen', 'carbon dioxide only', 'argon only'], 1, {
        scene: 'After running, you breathe faster. The body is taking in the gas used to release energy from food.',
        explanation: 'Oxygen is essential for respiration in humans.',
      }),
      Q.mcq('Air is', ['a single pure gas', 'a mixture of gases', 'only water vapour', 'empty space with no matter'], 1),
      Q.short('The envelope of air around the Earth is the', 'atmosphere', { accepted: ['atmosphere', 'Atmosphere'] }),
      Q.mcq('Plants take in carbon dioxide and give out', ['only nitrogen', 'oxygen (in photosynthesis)', 'smoke', 'ozone only'], 1),
      Q.mcq('Wind is', ['still air', 'moving air', 'liquid water', 'a kind of soil'], 1, {
        scene: 'Clothes on a line flap when the air starts to move.',
        explanation: 'Moving air is called wind.',
      }),
      Q.short('The gas that makes up the largest part of air is', 'nitrogen', { accepted: ['nitrogen', 'Nitrogen', 'N2'] }),
      Q.mcq('Air supports burning because it contains', ['only nitrogen', 'oxygen', 'only dust', 'argon alone'], 1),
      Q.mcq('Water vapour in air is shown when', ['a cold bottle “sweats” with droplets', 'iron becomes wood', 'magnets point south only', 'sand dissolves'], 0, {
        scene: 'You take a chilled water bottle from the fridge. Tiny drops form on the outside.',
        explanation: 'Water vapour from air condenses on the cold surface.',
      }),
      Q.short('Tiny moving animals and dust in air show that air also contains', 'dust and microbes', { accepted: ['dust', 'dust particles', 'dust and microbes', 'smoke and dust', 'impurities'] }),
      Q.mcq('We must not burn plastic in the open because smoke', ['purifies air', 'adds harmful gases to the air we breathe', 'makes more oxygen', 'removes nitrogen usefully'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 1, chapterTitle: 'What, Where, How and When? (History)',
    slug: 'sources', name: 'Manuscripts & Inscriptions', icon: '📜',
    description: 'Manuscripts vs inscriptions, BC/AD dating, and early sources such as the Rigveda.',
    questions: [
      Q.mcq('How is a manuscript different from an inscription?', ['it is handwritten on palm leaf or paper', 'it is carved on stone or metal', 'it is always printed', 'it has no writing'], 0, {
        scene: 'In a museum, one case holds a palm-leaf book in ink. Another shows letters cut into a stone pillar.',
        explanation: 'Manuscripts are written by hand. Inscriptions are cut into hard surfaces.',
      }),
      Q.mcq('Which animal was among the first tamed by early humans?', ['horse', 'dog', 'elephant', 'camel'], 1),
      Q.mcq('BC dates', ['count forward from today only', 'count backward from the start of the Common Era / birth of Jesus in this system', 'are the same as AD years', 'are used only for weather'], 1, {
        scene: 'A timeline in the textbook marks 2500 BC to the left of year 1, then AD years to the right.',
        explanation: 'In the BC–AD system, BC years run backward from that starting point.',
      }),
      Q.short('The study of the past is called', 'history', { accepted: ['history', 'History'] }),
      Q.mcq('The Rigveda is an example of a', ['modern newspaper', 'old religious text / source', 'stone tool only', 'map of Europe'], 1),
      Q.mcq('People who study old objects from digs are', ['astronomers', 'archaeologists', 'pilots', 'grocers'], 1),
      Q.short('Along which river did some of the earliest cities in the subcontinent grow?', 'Indus', {
        accepted: ['Indus', 'Indus river', 'Sindhu', 'Indus (Sindhu)'],
        scene: 'A map shows early cities beside a river that flows to the Arabian Sea — the Indus.',
      }),
      Q.mcq('Manuscripts in the past were often written on', ['plastic sheets', 'palm leaf or birch bark', 'only computer screens', 'rubber stamps'], 1, {
        scene: 'A librarian wears gloves to turn fragile leaf pages that were copied by hand centuries ago.',
        explanation: 'Palm leaf and birch bark were common writing surfaces.',
      }),
      Q.mcq('The word “India” is linked in the chapter to the river', ['Nile', 'Indus / Sindhu', 'Amazon', 'Thames'], 1),
      Q.short('Carved writing on a hard surface is an', 'inscription', { accepted: ['inscription', 'inscriptions'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 3, chapterTitle: 'In the Earliest Cities (History)',
    slug: 'harappa', name: 'Harappan Cities', icon: '🏙️',
    description: 'Harappan town planning, crafts, the Great Bath, weights and the unread script.',
    questions: [
      Q.mcq('Harappan cities are famous for', ['no drains', 'planned streets and drainage', 'iron railways', 'paper money'], 1, {
        scene: 'A reconstructed street shows straight roads and covered drains running beside brick houses.',
        explanation: 'Planned streets and an advanced drainage system are Harappan hallmarks.',
      }),
      Q.mcq('The Great Bath was found at', ['Pataliputra', 'Mohenjo-daro', 'Madurai', 'Kannauj'], 1),
      Q.short('Harappan weights were often made of a stone called', 'chert', { accepted: ['chert', 'Chert'] }),
      Q.mcq('A typical Harappan house had', ['no bathroom ever', 'a courtyard and rooms, often a well', 'only tents', 'glass skyscrapers'], 1),
      Q.mcq('The Harappan script is', ['fully read like modern Hindi', 'still not fully deciphered', 'only numbers 1–9', 'the same as English'], 1, {
        scene: 'Tiny seals show animal pictures and signs nobody can yet read as a complete language.',
        explanation: 'The script remains undeciphered.',
      }),
      Q.short('The civilisation is often named after the first city excavated,', 'Harappa', { accepted: ['Harappa', 'Harappan', 'the Harappan civilisation'] }),
      Q.mcq('Harappan crafts included', ['only plastic toys', 'bead-making, pottery and metal work', 'printing newspapers', 'building aeroplanes'], 1),
      Q.mcq('Many scholars think the civilisation declined partly because of', ['too many computers', 'rivers changing course, floods or drying, and other stresses', 'a lack of bricks', 'the arrival of the printing press'], 1, {
        scene: 'Later layers show cities shrinking; some rivers that watered fields may have shifted.',
        explanation: 'Environmental and river changes are among the suggested reasons.',
      }),
      Q.short('What material were most Harappan buildings made of?', 'baked bricks', { accepted: ['baked bricks', 'bricks', 'burnt bricks', 'mud bricks'] }),
      Q.mcq('The citadel in a Harappan city was', ['the lower town’s market only', 'the higher, often walled part with special buildings', 'a forest camp', 'a Greek theatre'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 6, chapterTitle: 'New Questions and Ideas (History)',
    slug: 'buddha', name: 'Buddha & Mahavira', icon: '☸️',
    description: 'The Buddha, Mahavira, Upanishads, ahimsa and the sangha.',
    questions: [
      Q.mcq('The Buddha taught that people should follow the', ['eightfold path to end suffering', 'only one king’s orders', 'hunting of all animals', 'building of only forts'], 0, {
        scene: 'Under a tree at Bodh Gaya, Siddhartha seeks why people suffer and how craving can end.',
        explanation: 'The Eightfold Path is central to the Buddha’s teaching.',
      }),
      Q.mcq('Mahavira taught ahimsa, which means', ['collecting more taxes', 'not harming living beings', 'building stupas only', 'writing edicts in Greek'], 1),
      Q.short('The Buddhist community of monks and nuns is the', 'sangha', { accepted: ['sangha', 'Sangha', 'the sangha'] }),
      Q.mcq('Upanishads are texts that discuss', ['only cooking recipes', 'the atman and the brahman, and life’s questions', 'only war lists', 'modern physics'], 1),
      Q.mcq('Both Buddhism and Jainism', ['encouraged animal sacrifice', 'questioned animal sacrifice', 'banned all trade', 'started in Europe'], 1, {
        scene: 'Thinkers of the sixth–fifth centuries BCE ask whether killing animals in yajnas is the only path.',
        explanation: 'Both traditions emphasised non-violence toward living beings.',
      }),
      Q.short('Siddhartha Gautama is better known as the', 'Buddha', { accepted: ['Buddha', 'the Buddha', 'Gautama Buddha'] }),
      Q.mcq('Jain monks were taught to', ['live in luxury palaces only', 'lead simple lives and practise non-violence', 'become Magadha’s army', 'ignore truth-speaking'], 1),
      Q.mcq('The Buddha belonged by birth to a', ['Harappan merchant family only', 'gana (the Shakyas) in the Himalayan foothills', 'Greek colony', 'Chola navy'], 1, {
        scene: 'Kapilavastu’s Shakya clan raises a prince who later leaves home to seek answers.',
        explanation: 'The Shakyas were a gana in the Himalayan foothills.',
      }),
      Q.short('The idea of a lasting “self” discussed in the Upanishads is the', 'atman', { accepted: ['atman', 'Atman', 'atma'] }),
      Q.mcq('A vihara is', ['a fort for elephants only', 'a monastery where monks lived', 'a type of coin', 'a river tax'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 13, chapterTitle: 'Globe: Latitudes and Longitudes (Geography)',
    slug: 'globe', name: 'Latitudes & Longitudes', icon: '🌐',
    description: 'Equator, poles, tropics, meridians, Greenwich and time.',
    questions: [
      Q.mcq('The Equator is a', ['longitude of 180°', '0° latitude', 'the Prime Meridian', 'the Tropic of Capricorn'], 1, {
        scene: 'A globe has a belt painted around its fattest middle — 0° latitude.',
        explanation: 'The Equator is 0° latitude.',
      }),
      Q.mcq('All meridians are', ['of unequal length', 'of equal length', 'the same as the Equator', 'only in the south'], 1),
      Q.short('The Prime Meridian passes through', 'Greenwich', { accepted: ['Greenwich', 'London', 'Greenwich (London)', 'Greenwich, London'] }),
      Q.mcq('The Arctic Circle is in the', ['southern hemisphere only', 'northern hemisphere', 'on the Equator', 'on Mars'], 1),
      Q.mcq('Longitude helps us calculate', ['only rainfall', 'time differences', 'the height of mountains only', 'soil colour'], 1, {
        scene: 'When it is noon on the Prime Meridian, places 15° east are about one hour ahead.',
        explanation: 'Each 15° of longitude is roughly one hour of time.',
      }),
      Q.short('The 0° longitude line is the', 'Prime Meridian', { accepted: ['Prime Meridian', 'prime meridian', 'Greenwich Meridian'] }),
      Q.mcq('The Tropic of Cancer is at about', ['0°', '23½° N', '66½° S', '90° S'], 1),
      Q.mcq('Latitudes are', ['imaginary circles parallel to the Equator', 'lines from pole to pole only', 'real painted roads', 'the same as meridians'], 0, {
        scene: 'On the globe, the tropics and polar circles run east–west like stacked hoops.',
        explanation: 'Parallels of latitude circle the Earth east–west.',
      }),
      Q.short('How many time zones of one hour would circle the Earth if each is 15° of longitude?', '24', { accepted: ['24', 'twenty-four'] }),
      Q.mcq('The two poles are at', ['0° latitude', '90° N and 90° S', '180° latitude', '23½° only'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 15, chapterTitle: 'Maps (Geography)',
    slug: 'maps', name: 'Sketch, Plan & Scale', icon: '🗺️',
    description: 'Scale, directions, sketches vs plans, and types of maps.',
    questions: [
      Q.mcq('Distance on a map is shown by the', ['north arrow only', 'scale', 'colour of oceans only', 'title font'], 1, {
        scene: 'A legend says 1 cm on the paper equals 10 km on the ground.',
        explanation: 'Scale relates map distance to actual distance.',
      }),
      Q.mcq('A sketch is', ['always as accurate as a surveyed map', 'a rough drawing without an accurate scale', 'only a globe', 'a type of mountain'], 1),
      Q.short('The four cardinal directions are N, S, E and', 'W', { accepted: ['W', 'West', 'west', 'W (West)'] }),
      Q.mcq('A political map mainly shows', ['rainfall', 'countries and states', 'crops', 'mountains only'], 1),
      Q.mcq('Blue on many maps stands for', ['forests', 'water bodies', 'deserts', 'cities only'], 1, {
        scene: 'The atlas page paints seas and lakes in shades of blue.',
        explanation: 'Blue commonly represents water.',
      }),
      Q.short('A drawing of a small area like a room, with measurements, is a', 'plan', { accepted: ['plan', 'a plan', 'Plan'] }),
      Q.mcq('Intermediate directions include', ['only North', 'NE, SE, SW, NW', 'up and down only', 'the Equator'], 1),
      Q.mcq('A physical map emphasises', ['boundaries of states mainly', 'relief — mountains, plains, rivers', 'only language', 'election results'], 1, {
        scene: 'Browns and greens show height; blue lines trace rivers across the land.',
        explanation: 'Physical maps show natural features.',
      }),
      Q.short('The arrow on a map that shows north is the', 'north arrow', { accepted: ['north arrow', 'north line', 'direction indicator', 'north'] }),
      Q.mcq('Without a scale, a map', ['still gives exact distances always', 'cannot give accurate distances', 'becomes a globe', 'shows only time zones'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 16, chapterTitle: 'Major Domains of the Earth (Geography)',
    slug: 'domains', name: 'Lithosphere to Biosphere', icon: '🌏',
    description: 'Lithosphere, hydrosphere, atmosphere, biosphere, continents and oceans.',
    questions: [
      Q.mcq('The solid rocky crust is the', ['hydrosphere', 'lithosphere', 'atmosphere', 'biosphere only'], 1, {
        scene: 'Mountains, plains and the ocean floor are all part of Earth’s solid outer shell.',
        explanation: 'The lithosphere is the rocky domain.',
      }),
      Q.short('All water on Earth together is the', 'hydrosphere', { accepted: ['hydrosphere', 'Hydrosphere'] }),
      Q.mcq('The biosphere is where', ['only rocks exist', 'land, water and air meet and support life', 'no living thing can exist', 'only the Moon’s dust lies'], 1),
      Q.mcq('The largest continent is', ['Africa', 'Asia', 'Europe', 'Australia'], 1),
      Q.mcq('The largest ocean is the', ['Indian', 'Atlantic', 'Arctic', 'Pacific'], 3, {
        scene: 'On a world map the widest stretch of blue between Asia/Australia and the Americas is the Pacific.',
        explanation: 'The Pacific is the largest ocean.',
      }),
      Q.short('The thin blanket of air around Earth is the', 'atmosphere', { accepted: ['atmosphere', 'Atmosphere'] }),
      Q.mcq('There are how many major continents conventionally taught here?', ['5', '7', '3', '12'], 1),
      Q.mcq('The Indian Ocean is the only ocean named after a', ['star', 'country', 'poet', 'planet'], 1, {
        scene: 'South of India the sea bears the country’s name on the atlas.',
        explanation: 'The Indian Ocean is named after India.',
      }),
      Q.short('The narrow zone of life on Earth is the', 'biosphere', { accepted: ['biosphere', 'Biosphere'] }),
      Q.mcq('Continents and oceans together make up the Earth’s', ['only atmosphere', 'major surface domains of land and water', 'inner core only', 'Moon’s crust'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 17, chapterTitle: 'Major Landforms of the Earth (Geography)',
    slug: 'landforms', name: 'Mountains, Plateaus, Plains', icon: '⛰️',
    description: 'Mountains, plateaus, plains, rivers and tributaries and why plains attract settlement.',
    questions: [
      Q.short('A large body of water that flows through a channel on land is a', 'river', {
        accepted: ['river', 'River'],
        scene: 'From the hills a stream grows wider, carving a channel toward the sea.',
      }),
      Q.short('Smaller streams that join a main river are its', 'tributaries', { accepted: ['tributaries', 'tributary'] }),
      Q.mcq('Plateaus are often rich in', ['only ice', 'minerals', 'no soil ever', 'oil wells in every village'], 1, {
        scene: 'Miners work on a flat-topped upland where ore deposits are common.',
        explanation: 'Many plateaus have rich mineral deposits.',
      }),
      Q.mcq('Plains are generally', ['useless for farming', 'good for farming and settlement', 'always icy peaks', 'only ocean floors'], 1),
      Q.mcq('Young fold mountains include the', ['Aravallis only as the youngest', 'Himalayas', 'Deccan as a fold range', 'Nilgiris as ocean ridges'], 1),
      Q.mcq('Internal forces (like earth movements) can', ['only make rain', 'build mountains and plateaus', 'stop all rivers', 'create only maps'], 1, {
        scene: 'Slow crumpling of the crust raises a chain of fold mountains.',
        explanation: 'Endogenic forces create many large landforms.',
      }),
      Q.short('A flat-topped highland with steep sides is a', 'plateau', { accepted: ['plateau', 'Plateau', 'tableland'] }),
      Q.mcq('External forces such as running water', ['never change land', 'wear down and shape the land (erosion)', 'only build fold mountains', 'create the atmosphere'], 1),
      Q.mcq('People settle densely on plains because of', ['no water ever', 'fertile soil, flat land and easier transport', 'only steep cliffs', 'permanent ice'], 1, {
        scene: 'Villages and cities line a wide river plain with farms on both banks.',
        explanation: 'Plains offer soil, water and easier building.',
      }),
      Q.short('The Himalayas were formed by the folding of the Earth’s', 'crust', { accepted: ['crust', 'crustal plates', 'lithosphere', 'plates'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 20, chapterTitle: 'Understanding Diversity (Civics)',
    slug: 'diversity', name: 'Unity in Diversity', icon: '🪔',
    description: 'How India’s diversity of language, food and faith is lived, and why unity matters.',
    questions: [
      Q.mcq('Diversity means', ['everyone is identical', 'people differ in language, food, faith and more', 'only one festival exists', 'maps have one colour'], 1, {
        scene: 'In one school corridor you hear Tamil, Hindi and Assamese; lunch boxes smell of very different home food.',
        explanation: 'Diversity is the mix of ways people live and identify.',
      }),
      Q.mcq('The Jallianwala Bagh story in the chapter is used to show', ['only geography of Punjab', 'people of different backgrounds coming together', 'a type of crop', 'how to draw a map'], 1),
      Q.short('“Unity in ____” is a phrase often used for India.', 'diversity', { accepted: ['diversity', 'Diversity'] }),
      Q.mcq('A stereotype is', ['a careful individual fact', 'a fixed, over-simple idea about a group', 'a kind of map', 'a tax'], 1),
      Q.mcq('Two regions can share a similar climate yet', ['must have the same language and food', 'still differ in language, dress and food', 'cannot both be in India', 'never celebrate festivals'], 1, {
        scene: 'Kerala and the North-East both get heavy rain, but songs, scripts and dishes are not the same.',
        explanation: 'History and culture, not climate alone, shape diversity.',
      }),
      Q.short('Difference in the way people live, speak and worship is called', 'diversity', { accepted: ['diversity', 'cultural diversity', 'Diversity'] }),
      Q.mcq('Inequality becomes a problem when diversity is used to', ['enjoy many festivals', 'treat some groups as lesser', 'learn new languages', 'share food kindly'], 1),
      Q.mcq('Ladakh and Kerala are compared in the book to show', ['they are identical in every custom', 'very different regions that are both part of India', 'that only one can be Indian', 'only desert life'], 1, {
        scene: 'One chapter moves from cold high mountains and wool trade to coastal spices and the sea.',
        explanation: 'The contrast teaches diversity within one country.',
      }),
      Q.short('People of many religions joined the struggle against colonial rule. This is an example of', 'unity', { accepted: ['unity', 'unity in diversity', 'coming together', 'solidarity'] }),
      Q.mcq('Respecting diversity in a classroom means', ['forcing one language only', 'making space for different names, foods and festivals', 'ignoring all differences by mocking them', 'banning regional stories'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 22, chapterTitle: 'What is Government? (Civics)',
    slug: 'government', name: 'Why We Need Government', icon: '🏛️',
    description: 'Why we need government, three levels, laws, democracy vs monarchy, and adult franchise.',
    questions: [
      Q.mcq('Who is responsible for local streets and streetlights in a rural village?', ['the United Nations', 'the Gram Panchayat', 'the Supreme Court only', 'a private king'], 1, {
        scene: 'Potholes and dark lanes worry villagers. They take the complaint to the elected village body, not to a far-off court first.',
        explanation: 'Local civic work in a village is the Gram Panchayat’s job.',
      }),
      Q.mcq('Democracy means', ['one person rules by birth only', 'people have a say in how they are governed', 'no laws exist', 'only the army votes'], 1),
      Q.short('The three levels of government in India are local, state and', 'union', { accepted: ['union', 'central', 'national', 'Union / central'] }),
      Q.mcq('Universal Adult Franchise means', ['only rich men vote', 'every adult citizen can vote', 'children elect the PM', 'votes are sold'], 1),
      Q.mcq('Monarchy is rule by', ['elected representatives only', 'a king or queen, not by elected representatives', 'the Gram Sabha alone', 'all adults equally always'], 1, {
        scene: 'In a story-book kingdom the crown passes from parent to child; subjects do not elect the ruler.',
        explanation: 'Monarchy is hereditary rule.',
      }),
      Q.short('Rules that everyone is expected to follow, made by government, are', 'laws', { accepted: ['laws', 'law', 'the law'] }),
      Q.mcq('Government is needed to', ['only print textbooks', 'make and enforce decisions for the community (order, welfare, rights)', 'replace all families', 'stop all schools'], 1),
      Q.mcq('Women in India got the constitutional right to vote', ['never', 'along with men as adult citizens, not after a long separate wait as in some countries', 'only in 2010', 'only if they owned land'], 1, {
        scene: 'The chapter contrasts India’s adult franchise at independence with countries that delayed votes for women.',
        explanation: 'The Constitution gave adult women the vote from the start of the Republic.',
      }),
      Q.short('A government where people elect their leaders is a', 'democracy', { accepted: ['democracy', 'democratic government', 'Democracy'] }),
      Q.mcq('Traffic rules are an example of', ['optional suggestions with no government', 'laws that government can enforce', 'only school homework', 'monarchy only'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 23, chapterTitle: 'Key Elements of a Democratic Government (Civics)',
    slug: 'democracy', name: 'How Democracy Works', icon: '🗳️',
    description: 'Participation, accountability, conflict resolution, equality and franchise.',
    questions: [
      Q.mcq('What does “Universal Adult Franchise” mean?', ['every adult citizen can vote', 'only adults with land can vote', 'every child can vote', 'voting is done on one day'], 0, {
        scene: 'On polling day, women and men of every caste and income stand in one line with voter ID cards.',
        explanation: 'Every adult citizen can vote, whatever their caste, gender or wealth.',
      }),
      Q.mcq('In a democracy, the government must', ['never explain itself', 'be accountable and answerable to the people', 'ban all newspapers', 'cancel all elections'], 1),
      Q.mcq('Resolving conflict without violence is important because', ['it is slower always', 'it protects rights and peace', 'courts are closed', 'maps change'], 1, {
        scene: 'Two groups dispute a river’s water. A fair hearing is better than a street fight.',
        explanation: 'Peaceful resolution protects rights.',
      }),
      Q.short('Elections are held so people can ____ their representatives.', 'choose', { accepted: ['choose', 'elect', 'select', 'vote for'] }),
      Q.mcq('Apartheid in South Africa was', ['a sports festival', 'a system of racial discrimination', 'a type of monsoon', 'universal franchise'], 1),
      Q.mcq('Participation in a democracy includes', ['only sleeping on polling day', 'voting, discussing, and speaking up about issues', 'never reading the news', 'leaving all decisions to one family forever'], 1),
      Q.short('When leaders must explain their actions to citizens, that is', 'accountability', { accepted: ['accountability', 'accountable', 'answerability'] }),
      Q.mcq('Equality in a democracy means the government should', ['favour one race as in apartheid', 'treat people fairly and not support discrimination', 'stop all votes', 'rule by birth only'], 1, {
        scene: 'The chapter uses South Africa’s struggle to show why racial domination is the opposite of democratic equality.',
        explanation: 'Democracy requires equal respect and rights.',
      }),
      Q.mcq('If a decision harms a minority, a democratic government should', ['ignore them always', 'listen and seek a just solution', 'ban their language as a first step', 'cancel courts'], 1),
      Q.short('Nelson Mandela is remembered for fighting', 'apartheid', { accepted: ['apartheid', 'racial discrimination', 'apartheid in South Africa'] }),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 24, chapterTitle: 'Panchayati Raj (Civics)',
    slug: 'panchayat', name: 'Village Government', icon: '🏘️',
    description: 'Gram Sabha, Gram Panchayat, reservations and the three tiers of rural local government.',
    questions: [
      Q.mcq('All adult voters of a village meet in the', ['Lok Sabha', 'Gram Sabha', 'Rajya Sabha', 'High Court'], 1, {
        scene: 'Under a neem tree, every adult of the village can question how last year’s road money was spent.',
        explanation: 'The Gram Sabha is the meeting of all adult voters.',
      }),
      Q.mcq('The sarpanch is', ['a police rank in a city', 'the elected head of the Gram Panchayat', 'the President of India', 'a type of tax'], 1),
      Q.short('One-third of seats in panchayats are reserved for', 'women', { accepted: ['women', 'Women'] }),
      Q.mcq('The Zila Parishad works at the', ['village only', 'district level', 'United Nations', 'school classroom'], 1),
      Q.mcq('The Gram Sabha can', ['never ask about money', 'question the panchayat about money spent', 'elect the Prime Minister directly', 'run the Supreme Court'], 1, {
        scene: 'Accounts of a well-repair scheme are read out; members demand to know why the wall cracked.',
        explanation: 'The Gram Sabha watches over the panchayat’s work.',
      }),
      Q.short('The three tiers of Panchayati Raj are village, block and', 'district', { accepted: ['district', 'zila', 'Zila Parishad', 'district level'] }),
      Q.mcq('The Panchayat Secretary', ['is always the sarpanch’s child', 'helps keep records and call meetings', 'is the High Court judge', 'prints currency'], 1),
      Q.mcq('The Janpad / Panchayat Samiti is the', ['national parliament', 'block-level panchayat body', 'only a city mayor', 'army unit'], 1, {
        scene: 'Several village panchayats send members to a meeting at the block headquarters.',
        explanation: 'The middle tier works at block level.',
      }),
      Q.short('Who elects the members of the Gram Panchayat?', 'Gram Sabha / voters', { accepted: ['Gram Sabha', 'voters', 'the people', 'adult voters', 'Gram Sabha / voters'] }),
      Q.mcq('A watershed and drinking-water problem in a village is first a matter for', ['NASA', 'the local panchayat institutions', 'only foreign embassies', 'the stock market'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 26, chapterTitle: 'Urban Administration (Civics)',
    slug: 'urban', name: 'Municipal Work', icon: '🏙️',
    description: 'Municipal corporations, wards, mayors, taxes and urban services such as garbage collection.',
    questions: [
      Q.mcq('Garbage collection in a big city is usually the job of the', ['Gram Panchayat', 'Municipal Corporation', 'Army only', 'Post Office'], 1, {
        scene: 'At dawn, a municipal truck moves down a ward collecting bins. This is city government work, not a village panchayat.',
        explanation: 'Urban sanitation is a municipal function.',
      }),
      Q.mcq('Cities are divided into wards so that', ['nobody can vote', 'people elect ward councillors', 'only the mayor is hereditary', 'garbage is never collected'], 1),
      Q.short('The head of a municipal corporation is often called the', 'mayor', { accepted: ['mayor', 'Mayor', 'the mayor'] }),
      Q.mcq('Municipal taxes help pay for', ['only space travel', 'street lights, water and sanitation', 'the President’s salary only', 'farming in villages only'], 1),
      Q.mcq('If a public service in a ward fails, citizens can', ['never complain', 'complain to the councillor or municipal office', 'only leave India', 'elect the sarpanch of that city'], 1, {
        scene: 'A broken streetlight stays dark for weeks; residents write to their ward councillor.',
        explanation: 'Urban local bodies are meant to be answerable.',
      }),
      Q.short('A smaller urban body in a town (not a huge city) is often a municipal', 'council', { accepted: ['council', 'municipality', 'municipal council', 'board'] }),
      Q.mcq('The Municipal Commissioner is usually', ['an elected child', 'an appointed official who implements decisions', 'the village patwari', 'a type of tax'], 1),
      Q.mcq('Property tax is a common municipal tax on', ['only bicycles in villages', 'buildings and land in the city', 'only forests', 'the Moon'], 1, {
        scene: 'A house owner receives a municipal bill based on the property’s assessed value.',
        explanation: 'Property tax funds city services.',
      }),
      Q.short('City areas elect representatives called ward', 'councillors', { accepted: ['councillors', 'councilors', 'councillor', 'corporators'] }),
      Q.mcq('Contracting a private company to collect garbage still leaves the city body', ['with no duty at all', 'responsible for seeing that the work is done', 'unable to tax anyone', 'replaced by the Gram Sabha'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 27, chapterTitle: 'Rural Livelihoods (Civics)',
    slug: 'rural-work', name: 'Farm & Non-farm Work', icon: '🚜',
    description: 'Farmers, landless labour, debt, and non-farm village occupations.',
    questions: [
      Q.mcq('A landless labourer usually earns by', ['owning a factory', 'working on others’ fields for wages', 'printing money', 'teaching in a university only'], 1, {
        scene: 'At harvest, Thulasi works on a landlord’s field from morning and is paid a daily wage, not a share of the land.',
        explanation: 'Landless labourers sell their labour on others’ farms.',
      }),
      Q.mcq('In a village', ['every family owns enough land to live on farming alone', 'not every family owns enough land to live on farming alone', 'nobody ever works', 'all are large farmers'], 1),
      Q.short('People who borrow money and struggle to repay are in', 'debt', { accepted: ['debt', 'Debt', 'indebted'] }),
      Q.mcq('Fishing, weaving and shopkeeping in a village are', ['only urban jobs', 'rural non-farm livelihoods', 'illegal always', 'the same as IT jobs'], 1),
      Q.mcq('A large farmer and a small farmer', ['have the same risks and profits always', 'do not have the same risks and profits', 'never use seeds', 'both own factories'], 1, {
        scene: 'One household hires labour and sells a surplus; another must also work for wages when their tiny plot fails.',
        explanation: 'Scale of land changes vulnerability and profit.',
      }),
      Q.short('Farmers who work on others’ land for a share of the crop are often called', 'sharecroppers', { accepted: ['sharecroppers', 'share croppers', 'tenant farmers', 'tenants'] }),
      Q.mcq('Kalpattu-type coastal villages may combine', ['only desert herding', 'farming with fishing and other work', 'only call centres', 'no sea at all'], 1),
      Q.mcq('When rains fail, small farmers often', ['become instantly rich', 'face crop loss and more debt', 'stop needing food', 'buy the whole village'], 1, {
        scene: 'A dry monsoon leaves a small plot brown; the family already owes the trader for last year’s seeds.',
        explanation: 'Crop failure hits small farmers hardest.',
      }),
      Q.short('Besides farming, village work can include', 'weaving', { accepted: ['weaving', 'fishing', 'shopkeeping', 'pottery', 'labour', 'many non-farm jobs'] }),
      Q.mcq('Agricultural labourers are among the', ['always richest group', 'poorer groups in many villages', 'only city mayors', 'owners of all land'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Social Science', chapterNum: 28, chapterTitle: 'Urban Livelihoods (Civics)',
    slug: 'urban-work', name: 'Work in the City', icon: '🛠️',
    description: 'Street vendors, workshops, offices, regular vs casual work and the informal sector.',
    questions: [
      Q.mcq('A street vendor is part of the', ['only government service', 'informal / self-employed city work', 'armed forces', 'Gram Sabha'], 1, {
        scene: 'Bachchu Manjhi prepares a thela of snacks near a busy crossing. He has no office ID, yet the city depends on such work.',
        explanation: 'Street vending is typically informal self-employment.',
      }),
      Q.mcq('Factory and office workers usually have', ['less regular wages than casual labourers always', 'more regular wages than many casual labourers', 'no working hours', 'only farm land'], 1),
      Q.short('A person who employs workers in a workshop is an', 'employer', { accepted: ['employer', 'Employer', 'an employer'] }),
      Q.mcq('Call-centre staff typically work', ['only on farms', 'in offices using phones and computers', 'as fishers at sea', 'as patwaris'], 1),
      Q.mcq('In a city', ['everyone has a permanent job and a big house', 'people have very different kinds of work and security', 'there is no informal work', 'all are mayors'], 1, {
        scene: 'The same street has a vendor, a tailor’s shop, and a glass office tower — three kinds of urban livelihood.',
        explanation: 'Urban work is highly unequal in pay and security.',
      }),
      Q.short('Workers without a regular contract or social security are often in the', 'informal sector', { accepted: ['informal sector', 'unorganised sector', 'informal', 'unorganised'] }),
      Q.mcq('A showroom salesperson with a monthly salary is usually', ['casual daily wage only', 'in more organised / regular employment', 'a sarpanch', 'landless rural only'], 1),
      Q.mcq('Vendors on the street often face', ['guaranteed air-conditioned offices', 'eviction, bribes or lack of a safe pitch', 'zila parishad elections only', 'Ashokan edicts'], 1, {
        scene: 'A vegetable seller is told to move because “the footpath is not for them,” even though customers need the stall.',
        explanation: 'Informal vendors have insecure spaces.',
      }),
      Q.short('People who work in another’s factory for a daily wage without job security are', 'casual labourers', { accepted: ['casual labourers', 'casual workers', 'daily wage workers', 'casual labour'] }),
      Q.mcq('Urban livelihoods include', ['only farming on the Yamuna always', 'vending, workshops, factories and offices', 'only Gram Panchayat jobs', 'only herding sheep'], 1),
    ],
  }),

  activity({
    classNum: C, subject: 'English', chapterNum: 11, chapterTitle: 'Grammar in Context',
    slug: 'grammar', name: 'Articles, Tenses, Prepositions', icon: '✍️',
    description: 'a/an/the, prepositions of time and place, and tense correction inside a short paragraph.',
    questions: [
      Q.short('Choose the article: She is ____ honest girl.', 'an', {
        accepted: ['an'],
        scene: 'In her diary Meera writes: “She is ___ honest girl who returned my lost purse.” The next sound is the vowel in “honest.”',
        rubric: 'Use an before a vowel sound; “honest” begins with a silent h.',
      }),
      Q.short('We will meet ____ Monday.', 'on', { accepted: ['on'] }),
      Q.mcq("Correct: He 'go' to school yesterday.", ['He go to school yesterday.', 'He went to school yesterday.', 'He gone to school yesterday.', 'He going to school yesterday.'], 1, {
        scene: 'A notice on the board is full of errors: “He go to school yesterday and see an owl.”',
        explanation: 'Yesterday needs the simple past: went.',
      }),
      Q.mcq('We use “an” before', ['a consonant sound, as in “a university” only always', 'a vowel sound, as in “an hour”', 'every noun', 'only names of cities'], 1),
      Q.short('The cat is ____ the table (sleeping on top).', 'on', { accepted: ['on'] }),
      Q.mcq('“The” is used when', ['we first mention any one of many', 'the listener knows which one we mean', 'we never mean a particular one', 'the noun is plural only'], 1, {
        scene: '“A boy found a dog. The boy wrapped the dog in a jacket.” The second mention uses the.',
        explanation: 'The marks something already identified.',
      }),
      Q.mcq('Fill the gap: They have lived here ____ 2018.', ['in', 'since', 'on', 'at'], 1),
      Q.mcq('Which sentence is correct?', ['She didn’t went to the fair.', 'She didn’t go to the fair.', 'She doesn’t went to the fair.', 'She not go to the fair yesterday.'], 1, {
        scene: 'Rasheed’s uncle edits a line in the boy’s diary about not returning to the lucky shop.',
        explanation: 'After did/didn’t use the base verb: go.',
      }),
      Q.short('Article: I saw ____ European tourist at the museum (consonant sound “y”).', 'a', { accepted: ['a'] }),
      Q.mcq('Preposition of place: The books are ____ the shelf (inside / resting there).', ['between Monday', 'on', 'since', 'ago'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'English', chapterNum: 12, chapterTitle: 'Reading Comprehension',
    slug: 'comprehension', name: 'Unseen Passage', icon: '📖',
    description: 'Factual and inferential questions on a short unseen passage about kindness in the rain.',
    questions: [
      Q.mcq('Why was the dog shivering?', ['It was laughing', 'It was cold and wet / frightened', 'It was dancing', 'It had eaten ice cream'], 1, {
        scene: 'Rain needles the street. A thin stray dog presses itself under a tea stall, fur stuck to its ribs. A boy kneels, pulls off his jacket, and wraps the animal. The stall owner brings a steel plate of leftover rice. The dog’s shaking slows. “You’re safe now,” the boy whispers, though nobody taught him those words.',
        explanation: 'Shivering here means cold, wet and fear — not play.',
      }),
      Q.mcq('The boy’s action shows he is', ['cruel', 'compassionate', 'lazy', 'angry'], 1),
      Q.mcq('Inference means', ['copying a sentence word for word only', 'working out a meaning that is not spelled out word for word', 'ignoring the passage', 'counting commas'], 1, {
        scene: 'The passage never says “the boy is kind,” yet we know it from the jacket and the whisper.',
        explanation: 'Inference reads between the lines.',
      }),
      Q.short('A word for a dog without a home is a ____ dog.', 'stray', { accepted: ['stray', 'homeless', 'street'] }),
      Q.mcq('Which line might the boy say to the dog?', ['You are safe with me now.', 'Go away from here!', 'Where is my jacket?', 'Dogs must pay for rice.'], 0, 'His actions show that he cares.'),
      Q.mcq('The stall owner’s rice plate suggests', ['he wants the dog gone only', 'the community can share kindness', 'the boy failed', 'it is a desert chapter'], 1),
      Q.mcq('“The dog’s shaking slows” implies the dog begins to', ['feel safer and warmer', 'run a race', 'read a notice', 'join a panchayat'], 0, {
        scene: 'After the jacket and food, the violent shiver eases — a clue, not a dictionary definition.',
        explanation: 'The body language shows comfort returning.',
      }),
      Q.short('Find a word in the passage idea that means “thin and bony.” (from “ribs” picture)', 'thin', { accepted: ['thin', 'skinny', 'bony', 'underfed'] }),
      Q.mcq('The whisper “You’re safe now” is important because', ['it is a grammar error', 'it shows care, not just a physical act', 'dogs read English notices', 'it is a municipal tax'], 1),
      Q.mcq('What is the main idea of the passage?', ['being kind to a stray animal', 'how to run a tea stall', 'why rain falls', 'how to train a dog'], 0, 'The boy and the stall owner both help.'),
    ],
  }),
  activity({
    classNum: C, subject: 'English', chapterNum: 13, chapterTitle: 'Functional Writing',
    slug: 'writing', name: 'Notice & Diary', icon: '📝',
    description: 'Notice format (date, heading, body, sign-off) and first-person diary voice.',
    questions: [
      Q.mcq('A school notice about a lost-and-found event must include', ['only emojis', 'date, heading, what/when/where, and who to contact', 'a poem of 20 stanzas', 'the national anthem only'], 1, {
        scene: 'The Cultural Club will hold a Lost-and-Found hour next Friday, 1:00 p.m., in the activity hall. Students should bring labelled items and see Ms Rao.',
        explanation: 'Notices need date, heading, facts and a name/designation.',
      }),
      Q.mcq('A diary is usually written in', ['only the third person like a news report', 'the first person and can include feelings', 'only Roman numerals', 'passive voice with no “I” ever'], 1),
      Q.short('The heading of a notice is often written in ____ letters.', 'capital', { accepted: ['capital', 'block', 'capital letters', 'block letters'] }),
      Q.mcq('Who usually signs a school notice?', ['a random student with no role', 'the teacher / secretary / organiser named', 'a cartoon character', 'nobody ever'], 1),
      Q.mcq('A notice should', ['hide the date so that more people come', 'show the date clearly', 'avoid the place', 'be only a secret diary'], 1, {
        scene: 'Without a date, students arrive on the wrong Friday and the hall is locked.',
        explanation: 'Date and time are essential notice facts.',
      }),
      Q.short('A diary entry often begins with the ____ and sometimes “Dear Diary.”', 'date', { accepted: ['date', 'the date', 'date and day'] }),
      Q.mcq('Which is the best notice heading?', ['wow stuff', 'LOST-AND-FOUND CAMP', 'i think maybe', 'Chapter 13 only'], 1),
      Q.mcq('Tone of a school notice should be', ['rude and jokey only', 'clear, formal and brief', 'as long as a novel', 'written only in code'], 1, {
        scene: 'Compare: “Yo find ur bag maybe” versus “Students may collect lost items from the activity hall on Friday, 1 p.m.”',
        explanation: 'Functional writing is concise and formal.',
      }),
      Q.short('Name one feeling word you might use in a diary (e.g. excited, nervous).', 'excited', { accepted: ['excited', 'nervous', 'happy', 'sad', 'proud', 'worried', 'relieved'] }),
      Q.mcq('The sign-off of a notice typically has', ['only a smiley', 'name and designation of the issuer', 'a full autobiography', 'no name so it looks official'], 1),
    ],
  }),
];
