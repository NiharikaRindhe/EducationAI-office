import type { ChapterActivity } from '../types';

/**
 * The chapters of the current NCERT books, Classes 5–8, in book order.
 * A line starting with # is a heading (a unit, or Part 2 of a book). Where a
 * book starts numbering again in Part 2, so does the number a child sees.
 */
interface Book {
  classNum: ChapterActivity['classNum'];
  subject: ChapterActivity['subject'];
  book: string;
  /** Chapter refs are `c<class>-<slug>-<n>`, counted through the whole book. */
  slug: string;
  chapters: string;
}

export interface Chapter {
  ref: string;
  classNum: ChapterActivity['classNum'];
  subject: ChapterActivity['subject'];
  book: string;
  /** Counted through the whole book: used for order and links. */
  num: number;
  /** As printed in the book. */
  label: number;
  group?: string;
  title: string;
}

const BOOKS: Book[] = [
  { classNum: 5, subject: 'Mathematics', book: 'Maths Mela', slug: 'maths', chapters: `
We the Travellers – I
Fractions
Angles as Turns
We the Travellers – II
Far and Near
The Dairy Farm
Shapes and Patterns
Weight and Capacity
Coconut Farm
Symmetrical Designs
Grandmother’s Quilt
Racing Seconds
Animal Jumps
Maps and Locations
Data Through Pictures` },
  { classNum: 5, subject: 'World Around Us', book: 'Our Wondrous World', slug: 'world', chapters: `
# Unit 1: Life Around Us
Water – The Essence of Life
Journey of a River
# Unit 2: Health and Well-being
The Mystery of Food
Our School – A Happy Place
# Unit 3: Incredible India
Our Vibrant Country
Some Unique Places
# Unit 4: Things Around Us
Energy – How Things Work
Clothes – How Things are Made
# Unit 5: Our Amazing Planet
Rhythms of Nature
Earth – Our Shared Home` },
  { classNum: 5, subject: 'English', book: 'Santoor', slug: 'santoor', chapters: `
# Unit 1: Let’s Have Fun
Papa’s Spectacles
Gone with the Scooter
# Unit 2: My Colourful World
The Rainbow
The Wise Parrot
# Unit 3: Water
The Frog
What a Tank!
# Unit 4: Ups and Downs
Gilli Danda
The Decision of the Panchayat
# Unit 5: Work is Worship
Vocation
Glass Bangles` },
  { classNum: 6, subject: 'Mathematics', book: 'Ganita Prakash', slug: 'maths', chapters: `
Patterns in Mathematics
Lines and Angles
Number Play
Data Handling and Presentation
Prime Time
Perimeter and Area
Fractions
Playing with Constructions
Symmetry
The Other Side of Zero` },
  { classNum: 6, subject: 'Science', book: 'Curiosity', slug: 'science', chapters: `
The Wonderful World of Science
Diversity in the Living World
Mindful Eating: A Path to a Healthy Body
Exploring Magnets
Measurement of Length and Motion
Materials Around Us
Temperature and its Measurement
A Journey through States of Water
Methods of Separation in Everyday Life
Living Creatures: Exploring their Characteristics
Nature’s Treasures
Beyond Earth` },
  { classNum: 6, subject: 'Social Science', book: 'Exploring Society: India and Beyond', slug: 'society', chapters: `
Locating Places on the Earth
Oceans and Continents
Landforms and Life
Timeline and Sources of History
India, That Is Bharat
The Beginnings of Indian Civilisation
India’s Cultural Roots
Unity in Diversity, or ‘Many in the One’
Family and Community
Grassroots Democracy – Part 1: Governance
Grassroots Democracy – Part 2: Local Government in Rural Areas
Grassroots Democracy – Part 3: Local Government in Urban Areas
The Value of Work
Economic Activities Around Us` },
  { classNum: 6, subject: 'English', book: 'Poorvi', slug: 'poorvi', chapters: `
# Unit 1: Fables and Folk Tales
A Bottle of Dew
The Raven and the Fox
Rama to the Rescue
# Unit 2: Friendship
The Unlikely Best Friends
A Friend’s Prayer
The Chair
# Unit 3: Nurturing Nature
Neem Baba
What a Bird Thought
Spices that Heal Us
# Unit 4: Sports and Wellness
Change of Heart
The Winner
Yoga – A Way of Life
# Unit 5: Culture and Tradition
Hamara Bharat – Incredible India!
The Kites
Ila Sachani: Embroidering Dreams with her Feet` },
  { classNum: 7, subject: 'Mathematics', book: 'Ganita Prakash', slug: 'maths', chapters: `
# Part 1
Large Numbers Around Us
Arithmetic Expressions
A Peek Beyond the Point
Expressions using Letter-Numbers
Parallel and Intersecting Lines
Number Play
A Tale of Three Intersecting Lines
Working with Fractions
# Part 2
Geometric Twins
Operations with Integers
Finding Common Ground
Another Peek Beyond the Point
Connecting the Dots…
Constructions and Tilings
Finding the Unknown` },
  { classNum: 7, subject: 'Science', book: 'Curiosity', slug: 'science', chapters: `
The Ever-Evolving World of Science
Exploring Substances: Acidic, Basic and Neutral
Electricity: Circuits and their Components
The World of Metals and Non-metals
Changes Around Us: Physical and Chemical
Adolescence: A Stage of Growth and Change
Heat Transfer in Nature
Measurement of Time and Motion
Life Processes in Animals
Life Processes in Plants
Light: Shadows and Reflections
Earth, Moon and the Sun` },
  { classNum: 7, subject: 'Social Science', book: 'Exploring Society: India and Beyond', slug: 'society', chapters: `
# Part 1
Geographical Diversity of India
Understanding the Weather
Climates of India
New Beginnings: Cities and States
The Rise of Empires
The Age of Reorganisation
The Gupta Era: An Age of Tireless Creativity
How the Land Becomes Sacred
From the Rulers to the Ruled: Types of Governments
The Constitution of India: An Introduction
From Barter to Money
Understanding Markets
# Part 2
The Story of Indian Farming
India and Her Neighbours
Empires and Kingdoms: 6th to 10th Centuries
Turning Tides: 11th and 12th Centuries
India, a Home to Many
The State, the Government and You
Infrastructure: Engine of India’s Development
Banks and the Magic of Finance` },
  { classNum: 7, subject: 'English', book: 'Poorvi', slug: 'poorvi', chapters: `
# Unit 1: Learning Together
The Day the River Spoke
Try Again
Three Days to See
# Unit 2: Wit and Humour
Animals, Birds, and Dr. Dolittle
A Funny Man
Say the Right Thing
# Unit 3: Dreams and Discoveries
My Brother’s Great Invention
Paper Boats
North, South, East, West
# Unit 4: Travel and Adventure
The Tunnel
Travel
Conquering the Summit
# Unit 5: Bravehearts
A Homage to Our Brave Soldiers
My Dear Soldiers
Rani Abbakka` },
  { classNum: 8, subject: 'Mathematics', book: 'Ganita Prakash', slug: 'maths', chapters: `
# Part 1
A Square and A Cube
Power Play
A Story of Numbers
Quadrilaterals
Number Play
We Distribute, Yet Things Multiply
Proportional Reasoning – 1
# Part 2
Fractions in Disguise
The Baudhāyana–Pythagoras Theorem
Proportional Reasoning – 2
Exploring Some Geometric Themes
Tales by Dots and Lines
Algebra Play
Area` },
  { classNum: 8, subject: 'Science', book: 'Curiosity', slug: 'science', chapters: `
Exploring the Investigative World of Science
The Invisible Living World: Beyond Our Naked Eye
Health: The Ultimate Treasure
Electricity: Magnetic and Heating Effects
Exploring Forces
Pressure, Winds, Storms and Cyclones
Particulate Nature of Matter
Nature of Matter: Elements, Compounds and Mixtures
The Amazing World of Solutes, Solvents and Solutions
Light: Mirrors and Lenses
Keeping Time with the Skies
How Nature Works in Harmony
Our Home: Earth, a Unique Life Sustaining Planet` },
  { classNum: 8, subject: 'Social Science', book: 'Exploring Society: India and Beyond', slug: 'society', chapters: `
# Part 1
Natural Resources and Their Use
Reshaping India’s Political Map
The Rise of the Marathas
The Colonial Era in India
Universal Franchise and India’s Electoral System
The Parliamentary System: Legislature and Executive
Factors of Production
# Part 2
World Geography: Some Glimpses
India’s Long Road to Independence
A Journey Through Indian Architecture
The Role of the Judiciary in Our Society
Citizenship: Rights and Duties
Dynamics of Population
India’s Urban Landscape
Cultural Currents: 13th to 17th Centuries` },
  { classNum: 8, subject: 'English', book: 'Poorvi', slug: 'poorvi', chapters: `
# Unit 1: Wit and Wisdom
The Wit that Won Hearts
A Concrete Example
Wisdom Paves the Way
# Unit 2: Values and Dispositions
A Tale of Valour: Major Somnath Sharma and the Battle of Badgam
Somebody’s Mother
Verghese Kurien – I Too Had A Dream
# Unit 3: Mystery and Magic
The Case of the Fifth Word
The Magic Brush of Dreams
Spectacular Wonders
# Unit 4: Environment
The Cherry Tree
Harvest Hymn
Waiting for the Rain
# Unit 5: Science and Curiosity
Feathered Friend
Magnifying Glass
Bibha Chowdhuri: The Beam of Light that Lit the Path for Women in Indian Science` },
];

export const CHAPTERS: Chapter[] = BOOKS.flatMap((b) => {
  const out: Chapter[] = [];
  let group: string | undefined;
  let label = 0;
  for (const line of b.chapters.trim().split('\n')) {
    if (line.startsWith('# ')) {
      group = line.slice(2);
      if (group.startsWith('Part')) label = 0;
      continue;
    }
    label += 1;
    const num = out.length + 1;
    out.push({ ref: `c${b.classNum}-${b.slug}-${num}`, classNum: b.classNum, subject: b.subject, book: b.book, num, label, group, title: line });
  }
  return out;
});
