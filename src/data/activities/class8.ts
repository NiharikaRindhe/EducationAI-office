import { activity, Q, type ChapterActivity } from './types';

const C = 8 as const;

export const CLASS_8_ACTIVITIES: ChapterActivity[] = [
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 2, chapterTitle: 'Linear Equations in One Variable',
    slug: 'linear', name: 'Age & Digit Equations', icon: '𝑥',
    description: 'Set up and solve linear equations from word problems.',
    questions: [
      Q.short('The sum of three consecutive multiples of 8 is 888. What is the smallest of these multiples?', '288', {
        accepted: ['288'],
        scene: 'A maths-lab poster says three consecutive multiples of 8 add to 888. Find them, starting with the smallest.',
        rubric: '8(n−1) + 8n + 8(n+1) = 24n = 888, so n = 37. The multiples are 288, 296 and 304.',
      }),
      Q.mcq('Solve (2x + 5)/3 = (3x − 1)/4. The value of x is', ['17', '20', '23', '26'], 2, {
        scene: 'A balance puzzle: one-third of (2x + 5) equals one-quarter of (3x − 1).',
        explanation: '4(2x + 5) = 3(3x − 1) → 8x + 20 = 9x − 3 → 23 = x.',
      }),
      Q.short('The sum of three consecutive even integers is 150. What is the middle integer?', '50', {
        accepted: ['50'],
        scene: 'A number-lab card says three even integers in a row add to 150.',
        rubric: '(n − 2) + n + (n + 2) = 3n = 150, so n = 50.',
      }),
      Q.short('The denominator of a fraction is 4 more than the numerator. Adding 1 to both terms gives 1/2. Write the original fraction.', '3/7', {
        accepted: ['3/7', '3 / 7'],
        scene: 'A puzzle slip: “My denominator is 4 more than my numerator. Nudge both by 1 and I become one-half.”',
        rubric: '(x + 1)/(x + 5) = 1/2 → 2x + 2 = x + 5 → x = 3, so 3/7.',
      }),
      Q.mcq('Aman’s age is x years. His father is 4 years older than three times Aman’s age and is 40. Which equation is correct?', ['3x − 4 = 40', '3x + 4 = 40', 'x + 4 = 40', '4x + 3 = 40'], 1, {
        scene: 'On a family form Aman writes his age as x. His father, aged 40, is 4 years older than three times Aman’s age.',
      }),
      Q.mcq('Which of the following is a linear equation in one variable?', ['x² + 1 = 0', '2x + 3 = 11', 'xy = 6', 'x + y + z = 1'], 1),
      Q.short('The digits of a two-digit number differ by 3. The tens digit is larger. The number plus its reverse is 143. What is the number?', '85', {
        accepted: ['85'],
        scene: 'A cryptarithm card shows a two-digit number 10x + y with x − y = 3. Adding the reverse 10y + x gives 143.',
        rubric: 'x − y = 3 and 11(x + y) = 143 ⇒ x + y = 13, so x = 8, y = 5.',
      }),
      Q.mcq('If 3(x − 2) = 15, then x equals', ['3', '5', '7', '9'], 2),
      Q.short('A rectangle is 4 cm longer than it is wide. Its perimeter is 56 cm. Find the width in cm.', '12', {
        accepted: ['12', '12 cm'],
        rubric: '2(w + w + 4) = 56 → 2w + 4 = 28 → w = 12.',
      }),
      Q.mcq('Solve x/4 + 5 = 8. Then x is', ['12', '3', '32', '20'], 0, 'x/4 = 3, so x = 12.'),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 3, chapterTitle: 'Understanding Quadrilaterals',
    slug: 'quads', name: 'Parallelograms & Polygons', icon: '▱',
    description: 'Angle sum of polygons and properties of parallelograms.',
    questions: [
      Q.short('What is the sum of the interior angles of a hexagon, in degrees?', '720', {
        accepted: ['720', '720°'],
        scene: 'A honeycomb cell is a regular hexagon. The class is asked for the sum of its six interior angles before finding each angle.',
        rubric: '(n − 2) × 180° with n = 6 gives 720°.',
      }),
      Q.mcq('Opposite angles of a parallelogram are', ['always 90°', 'equal', 'supplementary only if it is a square', 'never equal'], 1),
      Q.mcq('A quadrilateral with all sides equal and all angles 90° is a', ['rhombus that is not a square', 'rectangle that is not a square', 'square', 'trapezium'], 2),
      Q.mcq('A trapezium is a quadrilateral with', ['no parallel sides', 'a pair of parallel sides', 'four right angles always', 'all sides equal always'], 1),
      Q.short('Each exterior angle of a regular octagon, in degrees?', '45', {
        accepted: ['45', '45°'],
        scene: 'A stop-sign shape is a regular octagon. Students walk around it, adding the exterior angles, which total 360°.',
      }),
      Q.mcq('Diagonals of a rectangle', ['are unequal', 'are equal', 'bisect the angles always', 'are perpendicular always'], 1),
      Q.short('The sum of interior angles of an n-gon is given by which expression in degrees? Write (n-2)*180.', '(n-2)*180', ['(n-2)*180', '(n − 2) × 180', '(n-2)×180', '(n-2)180']),
      Q.mcq('Diagonals of a rhombus', ['are equal always', 'bisect each other at right angles', 'are never perpendicular', 'are parallel'], 1, {
        scene: 'A kite-shop window shows a rhombus-shaped kite. The two wooden spars cross at the centre and look perpendicular.',
      }),
      Q.short('One angle of a parallelogram is 70°. Find the adjacent angle in degrees.', '110', ['110', '110°']),
      Q.mcq('A square is a', ['rectangle and a rhombus', 'trapezium only', 'triangle', 'circle'], 0),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 6, chapterTitle: 'Squares and Square Roots',
    slug: 'squares', name: 'Squares & Roots', icon: '²',
    description: 'Perfect squares, square roots by prime factors and estimation.',
    questions: [
      Q.short('Find √144.', '12', ['12']),
      Q.mcq('A perfect square never ends with the digit', ['0', '4', '7', '5'], 2, 'Squares do not end in 2, 3, 7 or 8.'),
      Q.mcq('13² equals', ['169', '136', '26', '149'], 0),
      Q.short('Find √81.', '9', ['9']),
      Q.short('Find √324 by prime factorisation.', '18', {
        accepted: ['18'],
        scene: '324 = 2² × 3⁴. Pairing primes gives √324 = 2 × 3².',
      }),
      Q.mcq('Which of these is a perfect square?', ['18', '27', '49', '50'], 2),
      Q.mcq('The square of an odd number is', ['even', 'odd', 'always a multiple of 10', 'always 1'], 1),
      Q.short('How many zeros are at the end of 100²?', '4', {
        accepted: ['4', 'four'],
        scene: '100 = 10², so 100² = 10⁴ = 10,000.',
      }),
      Q.mcq('√0.09 equals', ['0.3', '0.03', '3', '0.9'], 0),
      Q.mcq('By estimation, √150 lies between', ['10 and 11', '12 and 13', '14 and 15', '15 and 16'], 1, {
        scene: '12² = 144 and 13² = 169, so √150 is a little more than 12.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 7, chapterTitle: 'Cubes and Cube Roots',
    slug: 'cubes', name: 'Cubes & Cube Roots', icon: '³',
    description: 'Perfect cubes and cube roots.',
    questions: [
      Q.short('Compute 5³.', '125', ['125']),
      Q.mcq('∛216 equals', ['4', '6', '8', '36'], 1),
      Q.mcq('The cube of an even number is', ['always odd', 'always even', 'sometimes a fraction', 'always 1'], 1),
      Q.short('Find ∛8.', '2', ['2']),
      Q.short('Is 729 a perfect cube? If yes, write its cube root.', '9', {
        accepted: ['9', 'yes 9', 'yes, 9'],
        scene: '729 = 3⁶ = (3²)³, so it is a perfect cube.',
      }),
      Q.mcq('Which of these is a perfect cube?', ['16', '27', '18', '32'], 1),
      Q.mcq('∛−1000 equals', ['10', '−10', '100', '−100'], 1, {
        scene: 'A temperature model uses a cube of a negative integer. Students recall that cubes keep the sign.',
      }),
      Q.short('Find 4³.', '64', ['64']),
      Q.mcq('A perfect cube can end with the digit', ['2 only never 8', '8, for example 8³ = 512', '7 only', 'never 0'], 1),
      Q.mcq('∛1 equals', ['0', '1', '3', '−1'], 1, {
        scene: 'The unit cube on the desk has volume 1 cubic unit and side 1.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 8, chapterTitle: 'Comparing Quantities',
    slug: 'compound', name: 'Compound Interest & Discount', icon: '💹',
    description: 'Compound interest, successive discounts and VAT ideas.',
    questions: [
      Q.short('Find the simple interest on Rs 1000 at 10% per annum for 2 years.', '200', ['200', 'Rs 200', '₹200']),
      Q.mcq('For the same principal, rate and time (more than 1 year), compound interest is generally', ['less than simple interest', 'more than simple interest if compounded', 'always zero', 'always equal to SI'], 1),
      Q.mcq('A 10% discount followed by another 10% is equal to a single discount of', ['20%', '19%', '10%', '21%'], 1, {
        scene: 'A jacket marked Rs 1000 is first reduced by 10%, then the shop takes 10% more off the new price.',
        explanation: '0.9 × 0.9 = 0.81, so 19% off, not 20%.',
      }),
      Q.short('Amount equals principal plus ____.', 'interest', ['interest']),
      Q.mcq('Marked price minus discount is the', ['cost price always', 'selling price', 'interest', 'loss'], 1),
      Q.short('CI on Rs 1000 at 10% per annum compounded annually for 2 years.', '210', {
        accepted: ['210', 'Rs 210', '₹210'],
        scene: 'Year 1 interest is Rs 100. Year 2 interest is 10% of 1100, which is Rs 110. Total CI is Rs 210.',
      }),
      Q.mcq('GST is a tax on', ['only salaries', 'the sale of goods and services', 'rainfall', 'only exports of air'], 1),
      Q.mcq('Profit percent is calculated on the', ['selling price always', 'cost price', 'discount only', 'marked price only'], 1),
      Q.short('A shirt marked Rs 800 is sold at 25% discount. Find the selling price.', '600', ['600', 'Rs 600', '₹600']),
      Q.mcq('If a sum doubles in 8 years at simple interest, the annual rate is', ['8%', '10%', '12.5%', '25%'], 2, {
        scene: 'SI equals the principal when the amount doubles, so (P × R × 8)/100 = P ⇒ R = 12.5.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 9, chapterTitle: 'Algebraic Expressions and Identities',
    slug: 'identities', name: 'Identities', icon: '🔣',
    description: 'Use (a+b)², (a−b)² and (a+b)(a−b).',
    questions: [
      Q.short('Expand (x + 3)².', 'x^2+6x+9', ['x^2+6x+9', 'x² + 6x + 9', 'x^2 + 6x + 9', 'x²+6x+9']),
      Q.mcq('(a − b)(a + b) equals', ['a² + b²', 'a² − b²', 'a² − 2ab + b²', '2ab'], 1),
      Q.mcq('(a + b)² equals', ['a² + b²', 'a² + 2ab + b²', 'a² − 2ab + b²', '2a + 2b'], 1),
      Q.short('The coefficient of x in the expansion of (x + 5)(x + 2) is', '7', ['7']),
      Q.short('Evaluate 102² using (100 + 2)².', '10404', {
        accepted: ['10404', '10,404'],
        scene: 'Without a long multiplication, the class uses (100 + 2)² = 10000 + 400 + 4.',
      }),
      Q.mcq('(a − b)² equals', ['a² + 2ab + b²', 'a² − 2ab + b²', 'a² − b²', '2ab − b²'], 1),
      Q.mcq('99² using (100 − 1)² is', ['9801', '9901', '9999', '9800'], 0),
      Q.short('Expand (2x + 3y)(2x − 3y).', '4x^2-9y^2', ['4x^2-9y^2', '4x² − 9y²', '4x^2 - 9y^2', '4x²-9y²']),
      Q.mcq('The identity (x + a)(x + b) equals', ['x² + (a + b)x + ab', 'x² + ab', 'x² + a + b', '2x + a + b'], 0, {
        scene: 'Expanding (x + 4)(x + 7) gives x² + 11x + 28, which matches a = 4, b = 7.',
      }),
      Q.mcq('Which is an identity (true for all values)?', ['(x + 1)² = x² + 1', '(x + 1)² = x² + 2x + 1', 'x + 1 = 5', '2x = 8'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 10, chapterTitle: 'Visualising Solid Shapes',
    slug: 'views', name: 'Views of Solids', icon: '📦',
    description: 'Front, side and top views; Euler’s formula.',
    questions: [
      Q.mcq('The top view of a standing cylinder is usually a', ['rectangle', 'circle', 'triangle', 'hexagon'], 1, {
        scene: 'A tin can stands on the table. Looking straight down, you see only the circular lid.',
      }),
      Q.mcq('For many convex polyhedra, Euler’s formula is', ['F + V = E', 'F + V = E + 2', 'F − V = E', 'F + E = V'], 1),
      Q.short('A triangular pyramid is also called a ____.', 'tetrahedron', ['tetrahedron', 'triangular pyramid']),
      Q.mcq('A cube has how many vertices?', ['6', '8', '12', '4'], 1),
      Q.mcq('An isometric sketch is used to', ['hide all edges', 'suggest a 3-D look on paper', 'draw only pie charts', 'measure mass'], 1),
      Q.short('A cube has how many edges?', '12', ['12']),
      Q.mcq('A cube has how many faces?', ['4', '6', '8', '12'], 1, {
        scene: 'A dice is a cube: count the square faces you can paint.',
      }),
      Q.short('For a cube, F + V − E equals', '2', ['2'], '6 + 8 − 12 = 2.'),
      Q.mcq('The front view of a cube resting on a face is a', ['circle', 'square', 'triangle', 'line only'], 1),
      Q.mcq('A triangular prism has faces that include', ['only triangles', 'two triangular ends and three rectangular sides', 'six squares', 'one circle'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 11, chapterTitle: 'Mensuration',
    slug: 'mensuration', name: 'Surface Area & Volume', icon: '🛢️',
    description: 'Cubes, cuboids and cylinders in storage problems.',
    questions: [
      Q.short('A cylindrical tank has r = 7 m and h = 10 m. Volume in m³? Use π = 22/7.', '1540', {
        accepted: ['1540'],
        scene: 'A village water tank is a closed cylinder of radius 7 m and height 10 m. First find the volume in cubic metres.',
        rubric: 'V = πr²h = (22/7) × 49 × 10 = 1540 m³.',
      }),
      Q.short('That same tank volume in litres (1 m³ = 1000 L).', '1540000', ['1540000', '15,40,000', '1,540,000', '1540000 L']),
      Q.mcq('Total surface area of a cube of side a is', ['a²', '4a²', '6a²', '2a²'], 2),
      Q.mcq('Volume of a cuboid is', ['l + b + h', 'l × b × h', '2(l + b)', 'l² + b² + h²'], 1),
      Q.mcq('Lateral surface area of a closed cylinder is', ['2πr²', '2πrh', 'πr²h', 'πrl'], 1),
      Q.short('TSA of a cube of side 5 cm, in cm².', '150', {
        accepted: ['150', '150 cm²'],
        scene: 'A gift box is a cube of edge 5 cm. How much wrapping paper covers all six faces, ignoring overlap?',
      }),
      Q.mcq('Volume of a cylinder is', ['2πrh', 'πr²h', 'πr²', '2πr'], 1),
      Q.mcq('TSA of a cylinder is', ['2πr(h + r)', '2πrh only', 'πr² only', '4πr²'], 0),
      Q.short('Volume of a cuboid 8 cm × 5 cm × 2 cm, in cm³.', '80', ['80', '80 cm³']),
      Q.mcq('1 m³ of water equals', ['1 L', '10 L', '100 L', '1000 L'], 3, {
        scene: 'The tank problem converts cubic metres to litres using the NCERT fact 1 m³ = 1000 L.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 12, chapterTitle: 'Exponents and Powers',
    slug: 'exponents', name: 'Standard Form', icon: '🔬',
    description: 'Negative exponents and scientific notation.',
    questions: [
      Q.short('Express 0.00001275 in standard form.', '1.275 x 10^-5', {
        accepted: ['1.275 × 10^-5', '1.275 x 10^-5', '1.275×10⁻⁵', '1.275*10^-5', '1.275 × 10⁻⁵'],
        scene: 'A plant cell is 0.00001275 m long. Write this length as m × 10ⁿ with 1 ≤ m < 10.',
      }),
      Q.short('Simplify (3⁻⁷ ÷ 3⁻¹⁰) × 3⁻⁵. Write as a power of 3.', '3^-2', {
        accepted: ['3^-2', '3⁻²', '1/9', '1/3^2'],
        rubric: '3⁻⁷ ÷ 3⁻¹⁰ = 3³, then 3³ × 3⁻⁵ = 3⁻².',
      }),
      Q.mcq('10⁻³ equals', ['1000', '0.001', '0.01', '−30'], 1),
      Q.mcq('a⁻ⁿ equals', ['aⁿ', '1/aⁿ (a ≠ 0)', 'n/a', '−aⁿ'], 1),
      Q.mcq('Masses of planets are often written in', ['only a one-digit ordinary number', 'standard form m × 10ⁿ', 'Roman numerals', 'unit fractions only'], 1, {
        scene: 'A science table lists Earth’s mass as 5.97 × 10²⁴ kg rather than a 25-digit whole number.',
      }),
      Q.short('Write 3.5 × 10⁴ as an ordinary number.', '35000', ['35000', '35,000']),
      Q.mcq('(-2)³ equals', ['-6', '-8', '8', '-5'], 1),
      Q.mcq('Which is in standard form?', ['12.5 × 10³', '1.25 × 10⁴', '0.125 × 10⁵', '125 × 10²'], 1),
      Q.short('Simplify 2⁵ ÷ 2³.', '4', ['4', '2^2', '2²']),
      Q.mcq('5⁰ equals', ['0', '1', '5', 'undefined'], 1, {
        scene: 'A law-of-exponents drill includes a⁰ for a ≠ 0.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 13, chapterTitle: 'Direct and Inverse Proportions',
    slug: 'proportion', name: 'Work & Speed', icon: '👷',
    description: 'Decide direct vs inverse and solve work-time problems.',
    questions: [
      Q.short('15 workers can build a wall in 48 hours. How many workers are needed to finish the same wall in 30 hours?', '24', {
        accepted: ['24'],
        scene: 'A site engineer has 15 workers who need 48 hours. The deadline is cut to 30 hours; more workers must join, assuming the same work rate.',
        rubric: 'Workers × hours is constant: 15 × 48 = 720 = n × 30 ⇒ n = 24.',
      }),
      Q.mcq('For a fixed distance, speed and time vary', ['directly', 'inversely', 'not at all', 'randomly'], 1),
      Q.mcq('If x and y vary directly, which is constant?', ['x + y', 'x/y', 'x − y', 'x y always 1'], 1),
      Q.short('More workers, less time for the same work is ____ proportion.', 'inverse', ['inverse', 'indirect', 'inversely']),
      Q.mcq('If 2 kg of rice cost Rs 80, the cost of 5 kg (direct proportion) is', ['Rs 32', 'Rs 200', 'Rs 160', 'Rs 40'], 1),
      Q.mcq('Which pair is in inverse proportion?', ['Number of workers and days to finish a job', 'Quantity of rice and its cost at a fixed rate', 'Radius and diameter of a circle', 'Side of a square and its perimeter'], 0, {
        scene: 'A mural that takes 6 artists 10 days would take fewer days if more artists work at the same rate.',
      }),
      Q.short('A car travels 60 km in 1 hour. Time in hours to travel 150 km at the same speed?', '2.5', ['2.5', '5/2', '2 1/2']),
      Q.mcq('If x y = 24 and x = 6, then y is', ['4', '18', '30', '144'], 0),
      Q.short('8 taps fill a tank in 6 hours. Hours needed if 12 similar taps are used?', '4', ['4', '4 hours']),
      Q.mcq('In direct proportion, if x is doubled then y is', ['halved', 'doubled', 'squared', 'unchanged'], 1, {
        scene: 'At a fixed price per pen, buying twice as many pens costs twice as much.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 15, chapterTitle: 'Introduction to Graphs',
    slug: 'graphs', name: 'Plot & Read Graphs', icon: '📈',
    description: 'Coordinates, linear graphs and travel graphs.',
    questions: [
      Q.mcq('The point (0, 5) lies on the', ['x-axis', 'y-axis', 'origin', 'line y = 0'], 1, {
        scene: 'On graph paper the point has x-coordinate 0 and y-coordinate 5, so it sits on the vertical axis.',
      }),
      Q.mcq('A straight-line graph can represent', ['only a circle', 'a linear relation between two quantities', 'only a pie chart', 'random scatter with no rule'], 1),
      Q.short('Write the coordinates of the origin as x, y.', '0, 0', ['0, 0', '0,0', '(0,0)', '(0, 0)']),
      Q.mcq('On a distance–time graph, a horizontal line means the object is', ['speeding up', 'at rest', 'going backwards only', 'moving at infinite speed'], 1),
      Q.mcq('The independent variable is often plotted on the', ['y-axis', 'x-axis', 'origin only', 'diagonal'], 1),
      Q.short('In which quadrant does the point (3, −2) lie? Write 1, 2, 3 or 4.', '4', {
        accepted: ['4', 'IV', 'fourth', 'quadrant 4', 'quadrant IV'],
        scene: 'A treasure map uses signed coordinates. The point (3, −2) is to the right of the origin and below the x-axis.',
      }),
      Q.mcq('The point (−2, 0) lies on the', ['y-axis', 'x-axis', 'line x = 2', 'first quadrant'], 1),
      Q.short('If a linear graph of y against x is a straight line through (0, 0) and (2, 6), what is y when x = 1?', '3', ['3']),
      Q.mcq('A line sloping upwards from left to right on a time–distance graph shows', ['decreasing distance', 'increasing distance with time', 'zero distance always', 'time going backwards'], 1),
      Q.mcq('Coordinates are written as', ['(y, x)', '(x, y)', 'x + y', 'only y'], 1, {
        scene: 'The teacher plots (4, 1): 4 steps along OX, then 1 step parallel to OY.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Mathematics', chapterNum: 16, chapterTitle: 'Playing with Numbers',
    slug: 'divisibility', name: 'Letters for Digits', icon: '🔢',
    description: 'Divisibility tests and cryptarithms.',
    questions: [
      Q.mcq('A number is divisible by 9 if', ['it ends with 9', 'the sum of its digits is divisible by 9', 'it is even', 'it ends with 0'], 1),
      Q.mcq('A number is divisible by 11 if the difference of the sums of its alternate digits is', ['always 5', '0 or a multiple of 11', 'always odd', 'equal to the last digit'], 1, {
        scene: 'For 2838: (2 + 3) − (8 + 8) = −11, which is a multiple of 11, so 2838 is divisible by 11.',
      }),
      Q.short('A number divisible by both 2 and 3 is divisible by ____.', '6', ['6']),
      Q.mcq('The two-digit number 10a + b reversed is', ['10b + a', 'a + b', '10a − b', 'ab'], 0),
      Q.mcq('If 10a + b is divisible by 9, then', ['a − b is 9', 'a + b is divisible by 9', 'a is 9', 'b is 0'], 1),
      Q.short('Is 252 divisible by 9? Write yes or no.', 'yes', {
        accepted: ['yes', 'Yes', 'YES'],
        scene: '2 + 5 + 2 = 9, which is divisible by 9.',
      }),
      Q.mcq('A number is divisible by 3 if', ['it ends with 3', 'the sum of its digits is divisible by 3', 'it is odd', 'it ends with 0'], 1),
      Q.short('Write a two-digit number 10a + b that equals 4(a + b). One such number is', '24', {
        accepted: ['24', '12', '36', '48'],
        rubric: '10a + b = 4a + 4b ⇒ 6a = 3b ⇒ b = 2a. Digits: 12, 24, 36, 48.',
      }),
      Q.mcq('A number is divisible by 5 if it ends with', ['2 or 4', '0 or 5', 'only 1', 'only 9'], 1),
      Q.mcq('Letters standing for digits in a puzzle (as in NCERT) must', ['repeat any values freely', 'each represent a single digit, consistently', 'be only vowels', 'be greater than 10'], 1, {
        scene: 'In a cryptarithm, S and E are digits. The same letter cannot mean two different digits in one puzzle.',
      }),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 2, chapterTitle: 'Microorganisms: Friend and Foe',
    slug: 'microbes', name: 'Friends & Foes', icon: '🦠',
    description: 'Classify microbes and match diseases to agents.',
    questions: [
      Q.mcq('The bacterium that helps milk turn into curd is', ['Lactobacillus', 'Plasmodium', 'Rhizopus', 'Amoeba'], 0, {
        scene: 'Warm milk is left overnight with a spoon of old curd. By morning it has set — a living microbe did the work.',
      }),
      Q.mcq('Malaria is caused by a protozoan called', ['Lactobacillus', 'Plasmodium', 'Rhizobium', 'Yeast'], 1),
      Q.mcq('Rust of wheat is caused by a', ['virus only', 'fungus', 'protozoan in blood', 'alga'], 1),
      Q.short('Citrus canker of lemon and orange trees is caused by a ____.', 'bacterium', ['bacterium', 'bacteria', 'bacterial pathogen']),
      Q.mcq('Antibiotics can', ['kill all viruses easily', 'kill or stop some bacteria but not viruses', 'replace vaccines for polio only', 'cure every fungal rust'], 1),
      Q.short('Yeast is usually classified as a ____.', 'fungus', ['fungus', 'fungi']),
      Q.mcq('Nitrogen-fixing bacteria in soil are', ['only harmful pathogens', 'useful friends of plants', 'viruses', 'algae only'], 1, {
        scene: 'Pea roots show pink nodules. Bacteria inside them add usable nitrogen to the soil.',
      }),
      Q.mcq('Which disease is caused by a virus?', ['Tuberculosis', 'Polio (or influenza, as in the chapter)', 'Malaria', 'Rust of wheat'], 1),
      Q.short('Name the insect that transmits Plasmodium (malaria).', 'mosquito', {
        accepted: ['mosquito', 'female Anopheles', 'Anopheles', 'anopheles mosquito'],
        scene: 'A health poster shows a mosquito and the word malaria. Which insect is the carrier?',
      }),
      Q.mcq('Food can be preserved by', ['only keeping it warm and wet', 'salting, drying, oil, or refrigeration', 'adding Plasmodium', 'leaving it open in the sun always'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 7, chapterTitle: 'Conservation of Plants and Animals',
    slug: 'conserve', name: 'Biodiversity & Forests', icon: '🐼',
    description: 'Deforestation, endemic species and protected areas.',
    questions: [
      Q.mcq('Endemic species are those found', ['all over the world equally', 'only in a particular area', 'only in zoos', 'only as fossils'], 1, {
        scene: 'The book mentions plants and animals of the Pachmarhi Biosphere Reserve that live naturally nowhere else.',
      }),
      Q.mcq('A biosphere reserve may contain', ['only a city mall', 'national parks and wildlife sanctuaries', 'only a coal mine', 'only crop fields'], 1),
      Q.short('Clearing of forests is called ____.', 'deforestation', ['deforestation']),
      Q.mcq('The Red Data Book lists', ['exam marks', 'endangered species', 'railway times', 'only minerals'], 1),
      Q.mcq('Recycling paper helps because it', ['increases the need to cut more trees', 'reduces the need to cut trees', 'causes more deforestation always', 'removes all oxygen'], 1),
      Q.short('A species facing a very high risk of extinction is called ____.', 'endangered', ['endangered', 'threatened']),
      Q.mcq('Project Tiger was launched to', ['cut more forests', 'protect tigers in their habitats', 'export all tigers', 'replace tigers with lions only'], 1, {
        scene: 'A sanctuary board shows a tiger and the year 1973 — a national project to save the species.',
      }),
      Q.mcq('Migratory birds travel long distances mainly to', ['escape unfavourable climate or to breed', 'avoid all water', 'live only in deserts forever', 'stop flying'], 0),
      Q.short('Reforestation means planting trees in a ____ area.', 'deforested', ['deforested', 'cleared', 'barren', 'cleared forest']),
      Q.mcq('Wildlife sanctuaries differ from zoos because animals', ['are always in small cages', 'live in their natural habitats with some protection', 'are only plastic models', 'cannot breed'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 8, chapterTitle: 'Cell — Structure and Functions',
    slug: 'cell', name: 'The Unit of Life', icon: '🔬',
    description: 'Plant vs animal cells and organelles.',
    questions: [
      Q.mcq('The control centre of the cell is the', ['mitochondrion', 'nucleus', 'vacuole', 'cell wall'], 1),
      Q.mcq('Which is present in plant cells but not in animal cells?', ['Nucleus', 'Cell wall', 'Cytoplasm', 'Cell membrane'], 1, {
        scene: 'Under the microscope an onion peel shows a box-like outline around each cell that a cheek cell lacks.',
      }),
      Q.short('The organelle called the powerhouse of the cell is the ____.', 'mitochondrion', ['mitochondrion', 'mitochondria']),
      Q.mcq('Chloroplasts are found in', ['animal cells', 'green plant cells', 'all bacteria equally', 'human red blood cells'], 1),
      Q.mcq('Amoeba is', ['a multicellular plant', 'a unicellular organism', 'a virus', 'a tissue of the liver'], 1),
      Q.short('The jelly-like substance between the nucleus and the cell membrane is ____.', 'cytoplasm', ['cytoplasm', 'protoplasm']),
      Q.mcq('Who first saw cork cells and used the word “cell”?', ['Mendel', 'Robert Hooke', 'Newton', 'Einstein'], 1, {
        scene: 'A 1665 drawing of a cork slice looks like a honeycomb of empty boxes.',
      }),
      Q.mcq('A plant cell’s large vacuole mainly', ['makes food in darkness always', 'stores water, sap and helps keep the cell firm', 'is the nucleus', 'is found only in viruses'], 1),
      Q.short('Chromosomes are found inside the ____.', 'nucleus', ['nucleus', 'nuclei']),
      Q.mcq('The cell membrane is', ['fully permeable to everything', 'selectively permeable', 'made of cellulose like a thick wall in animals', 'absent in all cells'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 11, chapterTitle: 'Force and Pressure',
    slug: 'force', name: 'Contact & Non-contact Forces', icon: '💪',
    description: 'Types of force and P = F/A.',
    questions: [
      Q.short('Why do porters place a round cloth on their heads when carrying loads?', 'To increase area and reduce pressure', {
        accepted: ['increase area', 'reduce pressure', 'larger area', 'less pressure', 'spread the force', 'To increase area and reduce pressure'],
        scene: 'A porter at the station coils a round cloth on his head before lifting a heavy trunk. The force of the load is the same, but it now acts on a larger area.',
        rubric: 'Larger area ⇒ smaller pressure for the same force (P = F/A).',
      }),
      Q.short('Pressure if 100 N acts on 2 m², in N/m² (or Pa).', '50', ['50', '50 Pa', '50 N/m²', '50 N/m2']),
      Q.mcq('Gravity is a', ['contact force', 'non-contact force', 'friction only', 'muscular force only'], 1),
      Q.mcq('Liquids exert pressure', ['only on the base, never the walls', 'on the walls and the bottom of the container', 'only in space with no container', 'never on a dam'], 1),
      Q.mcq('In SI units, force is measured in', ['pascal', 'newton', 'metre', 'watt'], 1, {
        scene: 'A spring balance in the lab is marked in N — the unit named after Newton.',
      }),
      Q.short('Pressure equals force divided by ____.', 'area', ['area', 'A']),
      Q.mcq('A sharp knife cuts better than a blunt one because', ['force is smaller always', 'area of the edge is smaller, so pressure is larger', 'pressure is always zero', 'area is larger so pressure falls'], 1),
      Q.mcq('Magnetic force is a', ['contact force only when touching', 'non-contact force', 'type of friction', 'muscular force'], 1, {
        scene: 'A magnet pulls a pin from a short distance before they touch.',
      }),
      Q.short('The SI unit of pressure is the ____.', 'pascal', ['pascal', 'Pa', 'N/m^2', 'N/m²']),
      Q.mcq('Atmospheric pressure is', ['zero at sea level', 'the pressure of the air around us', 'only inside a vacuum flask', 'always less than liquid pressure in a cup'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 12, chapterTitle: 'Friction',
    slug: 'friction', name: 'Static, Sliding, Rolling', icon: '🛞',
    description: 'Compare types of friction and ways to increase or reduce it.',
    questions: [
      Q.short('Arrange static, sliding and rolling friction in increasing order of magnitude.', 'rolling < sliding < static', {
        accepted: ['rolling < sliding < static', 'rolling, sliding, static', 'rolling < sliding < static friction'],
        scene: 'A heavy box is hardest to start (static). Once sliding, it is easier. On rollers it moves most easily.',
        rubric: 'Typically rolling < sliding < static.',
      }),
      Q.mcq('Aeroplanes have streamlined shapes mainly to', ['increase fluid friction', 'reduce drag / fluid friction', 'look old-fashioned', 'store more fuel in wings only'], 1),
      Q.mcq('Lubricants such as oil are used to', ['increase friction always', 'reduce friction', 'remove all gravity', 'increase weight'], 1),
      Q.short('Friction that acts on a body at rest when we try to move it is ____ friction.', 'static', ['static']),
      Q.mcq('Soles of shoes are grooved to', ['look pretty only', 'increase friction with the ground', 'reduce all friction to zero', 'make them lighter than air'], 1, {
        scene: 'On a wet tiled floor, a smooth leather sole slips; a grooved sports shoe grips better.',
      }),
      Q.mcq('Friction is a', ['non-contact force like gravity', 'contact force that opposes relative motion', 'type of magnetic force', 'force that always speeds objects up'], 1),
      Q.short('Ball bearings are used in machines to convert sliding friction into ____ friction.', 'rolling', {
        accepted: ['rolling', 'rolling friction'],
        scene: 'Cycle hubs and motor shafts use steel balls so parts roll instead of scraping.',
      }),
      Q.mcq('Fluid friction (drag) acts when a body moves through', ['only a vacuum', 'a liquid or a gas', 'only solid ice with no air', 'outer space with no medium'], 1),
      Q.mcq('Sprinkling powder on a carrom board', ['increases friction', 'reduces friction so the striker slides farther', 'stops all motion forever', 'creates magnetism'], 1, {
        scene: 'Before a carrom game, players dust the board so the striker does not stick.',
      }),
      Q.mcq('Which surface usually has more friction for the same block?', ['Smooth glass', 'Rough sandpaper', 'Ice', 'Oil-covered metal'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 16, chapterTitle: 'Light',
    slug: 'light', name: 'Laws of Reflection & Eyes', icon: '👁️',
    description: 'Multiple reflections, kaleidoscope, the human eye and Braille.',
    questions: [
      Q.mcq('If the angle of incidence is 30°, the angle of reflection is', ['60°', '30°', '90°', '0°'], 1, {
        scene: 'A ray hits a plane mirror. The incident ray, reflected ray and the normal all lie in one plane.',
      }),
      Q.mcq('A kaleidoscope works because of', ['refraction in water only', 'multiple reflections from mirrors', 'only a single lens', 'sound waves'], 1),
      Q.short('The light-sensitive screen at the back of the eye is the ____.', 'retina', ['retina']),
      Q.mcq('The blind spot is where', ['we see colours best', 'the optic nerve leaves the eye (no rods/cones)', 'tears form', 'the lens sits at the front'], 1),
      Q.mcq('Braille is', ['a type of mirror', 'a script of raised dots for people who cannot see', 'a law of reflection', 'a kaleidoscope toy'], 1),
      Q.short('The angle of incidence equals the angle of ____.', 'reflection', ['reflection']),
      Q.mcq('Two plane mirrors at 60° can form how many images (formula 360°/θ − 1)?', ['2', '5', '6', '1'], 1, {
        scene: 'A student holds two mirrors at 60°. The number of images is 360/60 − 1 = 5.',
      }),
      Q.mcq('The iris controls the', ['size of the pupil (light entering the eye)', 'length of the arm', 'echo of sound', 'taste of food'], 0),
      Q.short('Night blindness may be caused by lack of vitamin ____.', 'A', ['A', 'vitamin A']),
      Q.mcq('A regular reflection occurs from a', ['rough wall that scatters light', 'smooth polished surface such as a plane mirror', 'page of blotting paper only', 'cloud of smoke only'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 17, chapterTitle: 'Stars and the Solar System',
    slug: 'sky', name: 'Moon, Planets, Constellations', icon: '🌙',
    description: 'Phases of the moon, planets and why stars twinkle.',
    questions: [
      Q.mcq('The moon shines because it', ['burns like the Sun', 'reflects sunlight', 'is a star', 'has street lights'], 1, {
        scene: 'Even a “full moon” is a cold rocky ball; we see it only when sunlight bounces toward Earth.',
      }),
      Q.mcq('A constellation is', ['a single planet', 'a group of stars forming an imaginary pattern', 'a man-made satellite only', 'a type of comet tail only'], 1),
      Q.short('The planet with a prominent ring system in the chapter is ____.', 'Saturn', ['Saturn']),
      Q.mcq('A comet is', ['only a man-made satellite', 'a body of ice and dust that may show a tail near the Sun', 'a constellation name', 'the Moon itself'], 1),
      Q.mcq('Ursa Major is also associated with the', ['Southern Cross only', 'Great Bear / Saptarishi group of stars', 'rings of Saturn only', 'asteroid belt name for Earth'], 1),
      Q.short('Stars twinkle because of refraction in the Earth’s ____.', 'atmosphere', ['atmosphere', 'air', 'atmospheric refraction']),
      Q.mcq('Phases of the moon are caused by', ['the moon changing shape like clay', 'changing portion of the sunlit side visible from Earth', 'Earth’s shadow every night equally', 'clouds painting the moon'], 1, {
        scene: 'From a thin crescent to full moon, the same hemisphere is lit; our viewing angle changes over the month.',
      }),
      Q.mcq('A light-year is a unit of', ['time only, like a calendar year', 'distance (how far light travels in one year)', 'mass', 'temperature'], 1),
      Q.short('The star nearest to the Earth (not counting others in the night sky as closer) is the ____.', 'Sun', ['Sun', 'the Sun']),
      Q.mcq('Artificial satellites are used for', ['only decorating the sky', 'communication, weather and remote sensing', 'replacing the Sun', 'stopping the moon’s phases'], 1),
    ],
  }),
  activity({
    classNum: C, subject: 'Science', chapterNum: 18, chapterTitle: 'Pollution of Air and Water',
    slug: 'pollution', name: 'Clean Air, Clean Water', icon: '🏭',
    description: 'Smog, acid rain, potability and the Ganga Action Plan idea.',
    questions: [
      Q.mcq('Acid rain is caused mainly by', ['only water vapour', 'oxides of sulphur and nitrogen in air', 'only oxygen', 'only argon'], 1, {
        scene: 'Smoke from coal plants and vehicles releases SO₂ and NO₂, which dissolve in rain to form acids.',
      }),
      Q.mcq('CFCs damage the', ['ozone layer', 'only the soil’s iron', 'Earth’s core', 'only table salt'], 0),
      Q.short('Water that is safe to drink is called ____ water.', 'potable', ['potable']),
      Q.mcq('Sewage in a river can cause', ['only more fish always', 'water-borne disease and less oxygen for fish', 'purer drinking water', 'no change at all'], 1),
      Q.mcq('Planting trees and using CNG can help', ['increase smog always', 'reduce air pollution', 'destroy the ozone faster', 'add more CFCs'], 1),
      Q.short('The Ganga Action Plan was started to ____ the river.', 'clean', {
        accepted: ['clean', 'clean up', 'reduce pollution', 'treat sewage'],
        scene: 'A newspaper clip from the 1980s describes a government plan to intercept sewage before it entered the Ganga.',
      }),
      Q.mcq('Smog is', ['pure oxygen', 'a mix of smoke and fog that harms breathing', 'only morning dew', 'a type of potable water'], 1),
      Q.mcq('Greenhouse gases such as CO₂', ['always cool the Earth instantly', 'trap heat and can contribute to global warming', 'are only found on the Moon', 'are used to make ozone holes smaller by burning plastic'], 1, {
        scene: 'A climate diagram shows extra CO₂ from fuels holding back heat that would otherwise escape to space.',
      }),
      Q.short('Boiling water can kill many ____ but may not remove chemical pollutants.', 'germs', ['germs', 'microbes', 'bacteria', 'pathogens']),
      Q.mcq('Van Mahotsav is connected with', ['cutting all forests', 'planting trees', 'burning more coal', 'dumping sewage'], 1),
    ],
  }),

  activity({
    classNum: C, subject: 'English', chapterNum: 10, chapterTitle: 'Grammar in Context',
    slug: 'grammar', name: 'Reported Speech & If-clauses', icon: '✍️',
    description: 'He said to take the medicine — and if we had left earlier…',
    questions: [
      Q.mcq('Indirect: The doctor said to the patient, “Take these medicines on time.” Closest is', ['The doctor told the patient to take those medicines on time', 'The doctor said take these now only', 'The patient told the doctor to be ill', 'Take medicines, said nobody'], 0, { scene: 'A clinic slip: change the quoted command into reported speech without losing the advice.' }),
      Q.mcq('If we had left earlier, we ______ the train.', ['will catch', 'would have caught', 'catch', 'are catching'], 1),
      Q.short('Reported speech of “I am tired,” she said → She said she ____ tired.', 'was', { accepted: ['was'] }),
      Q.mcq('If it rains, we ______ indoors. (Type 1)', ['would have stayed', 'will stay', 'stayed last year', 'stay yesterday'], 1),
      Q.mcq('A gerund is a verb form used as a noun, as in', ['Running is healthy', 'Run!', 'He runs', 'Ran away'], 0, { scene: 'Three non-finites on the board: to run, running, broken (participle).' }),
      Q.short('“Don’t be late,” he said. → He told me ____ to be late.', 'not', { accepted: ['not', 'not to'] }),
      Q.mcq('Type 3 conditionals talk about', ['a real future habit', 'an unreal past (too late to change)', 'only commands', 'only names'], 1),
      Q.mcq('“She said, ‘I will help.’” → She said she ____ help.', ['will', 'would', 'helps', 'helping'], 1),
      Q.short('The infinitive of go is ____ go.', 'to', { accepted: ['to'] }),
      Q.mcq('We change this/these in reported speech often to', ['that/those when the time has shifted', 'always this', 'never change', 'only capitals'], 0),
    ],
  }),
];


