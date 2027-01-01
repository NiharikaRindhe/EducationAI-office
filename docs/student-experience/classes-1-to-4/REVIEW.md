# EduAI Classes 1–4: review and improvement plan

For CBSE children aged about 6 to 10, on PC, laptop and tablet. Updated after the improvements below were built and tested.

## Where it stands

**English, Maths and EVS now cover every chapter of the current NCERT books. Hindi is not in the app yet, and a primary teacher still has to check the new questions.**

| | Before | Now |
|---|---|---|
| Books followed | Mostly older books (Marigold, Math-Magic, Looking Around) | Mridang, Santoor, Joyful Mathematics, Maths Mela, Our Wondrous World |
| Chapters with something to play | 57 of 60, from the older list | All 120, plus 3 letters-and-sounds chapters |
| Games | 67 | 189 |
| Stories | The same 6 for every class | 6 for each class, 24 in all |
| Questions read aloud | None | All in Classes 1–2; a speaker button in Classes 3–4 |
| After a wrong answer | The right answer showed for 1.8 seconds | The reason shows, and waits until the child presses Next |

Three things to do before schools use it:

1. A primary teacher checks the questions against the printed books.
2. Try it with 5 to 10 children in each class.
3. Decide about Hindi.

## What was improved

### Content

- Every chapter has the same number and name as in the book.
- 849 written questions, plus maths questions that change every time.
- Letters A to Z in tracing and sounds. Before, tracing stopped at E and sounds at J.
- Addition and subtraction in all four classes, with word problems.
- Real bar charts. Before, "Bar Charts" was counting animals.
- New topics: shapes, symmetry, maps, rounding, perimeter, calendar and the 24-hour clock.
- Pictures that did not match their word were corrected.

### Learning

- Every answer has a short reason.
- Wrong choices are real mistakes, such as forgetting to carry. Before, some games had only two choices, so guessing worked.
- One game mixes the skills of its chapter, and never repeats a question in the same game.
- Number Slide starts on the small board, with fair star limits.
- Story stars and "Read" marks are now saved.

### UI/UX

- One big **Play next** button on home picks the next game in book order.
- Stories (it was called "Research") and My Map are on the home page.
- The smallest text in games is 14 px, and pale text is darker.
- Bigger answers, all the same size, so no answer stands out.
- A switch turns the voice off for a quiet lab. The computer remembers it.
- The child's own picture opens the account menu. It was a bell.
- My Work appears when a teacher gives work, and shows what to do.
- The colours, pictures and style are the same as before.

## How to improve it further

### Content

| Do this | Why | When |
|---|---|---|
| Teacher check of all questions | They are original and follow chapter topics taken from education websites, not from the books themselves | Before launch |
| Hindi, using Sarangi and Veena | It is a main subject in most CBSE schools | Next |
| 20 or more questions per chapter | English and EVS chapters have 8 to 12 now, so children will see repeats | Next |
| Small letters and numbers in tracing | Only capital letters can be traced now | Next |
| A picture on every story page | One picture for a whole story is too little for Class 1 | Later |
| Poems and listening tasks | The books have many poems | Later |

### Learning

| Do this | Why | When |
|---|---|---|
| Show game results to teachers | Teachers see chapters done, but not which skill a child finds hard | Next |
| Turn on Assign Tasks, with teacher approval | The page is switched off, and a child can mark their own work as done | Next |
| Easier or harder questions for each child | A weak child and a strong child get the same level now | Next |
| Bring back questions the child got wrong | Repeating after a few days helps memory | Later |
| Some answers typed, not chosen | Typing shows real understanding in Classes 3–4 | Later |
| One-page report for parents | Parents ask what the child learnt | Later |

### UI/UX

| Do this | Why | When |
|---|---|---|
| Recorded Indian voice for Classes 1–2 | The computer's voice depends on the PC, and letter sounds are better from a person | Next |
| Bigger text on My Trophies | A few labels there are still 12 px | Next |
| A slightly older look for Classes 3–4 | Ten-year-olds may find it babyish | Later |
| Fold finished chapters on the Games page | Up to 59 games is a long page | Later |

## Production checklist

| Item | Status |
|---|---|
| Every chapter has a game | Done, checked by an automatic test |
| Every question has one right answer and different choices | Done, checked by an automatic test |
| Maths answers are correct | Done, each kind of question is made hundreds of times and the sums are worked out again |
| All 189 games and 24 stories finish and save stars | Done, played in a real browser |
| Stars that children already won are kept | Done, checked before and after |
| Fits PC, laptop and tablet screens | Done at five sizes. At 1280×720, a few games need a small scroll |
| One child cannot see or change another's data | Done, 42 security tests pass |
| Voice on a real lab PC | **You need to check.** I cannot hear sound here. Windows needs an English voice installed |
| Questions checked by a teacher | **Not done** |
| Tried with real children | **Not done** |
| 40 children log in and play at once | Done on the test computer: no errors, slowest login 4.9 seconds. Repeat it on the real server |
| Improvements merged into `main` and live | **Not done.** They are on the branch `claude/quirky-feynman-lg3w8u` |

## How to change questions

1. Open the file in the `content` folder: `class-1-4-english.mjs`, `class-1-4-evs.mjs`, `class-1-4-maths.mjs` or `class-1-4-stories.mjs`.
2. Each question is one line, with the right answer first. The app mixes the order.

```
Which part makes food for the plant? | leaves | roots | flowers | seeds // Leaves make food using sunlight.
```

3. Check it. This stops you if a question is broken:

```bash
node scripts/build-class-1-4-content.mjs --check
```

4. A developer then makes a new database update from it. The steps are at the top of that script.

## Syllabus coverage

"Start" means letters and sounds, which come before Chapter 1. Some games, such as tracing, open one after another as the child wins stars.

### Class 1

**English: Mridang**

| Ch. | Chapter | Games |
|---|---|---|
| Start | Letters A to Z | Big and Small Letters, Trace A to E, Trace F to J, Trace K to O, Trace P to T, Trace U to Z |
| Start | Sounds of the Letters | Phonics A to E, Phonics F to J, Phonics K to O, Phonics P to T, Phonics U to Z |
| 1 | Two Little Hands | My Body |
| 2 | Greetings | Hello and Thank You |
| 3 | Picture Time | Look and Say, Picture Words |
| 4 | The Cap-seller and the Monkeys | Caps and Monkeys |
| 5 | A Farm | On the Farm, Hen and Chick Words |
| 6 | Fun with Pictures | Colours and Shapes, Kitten Words |
| 7 | The Food We Eat | Yummy Food |
| 8 | The Four Seasons | Hot, Cold and Rainy, Weather Words |
| 9 | Anandi's Rainbow | Rainbow Colours, Sky Words |

**Maths: Joyful Mathematics**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | Finding the Furry Cat! | Where Is the Cat? |
| 2 | What is Long? What is Round? | Roll or Slide? |
| 3 | Mango Treat | Count to 9 |
| 4 | Making 10 | Make Ten, How Many? |
| 5 | How Many? | Add and Take Away, Count & Add Stars |
| 6 | Vegetable Farm | Vegetable Sums |
| 7 | Lina's Family | Long or Short? |
| 8 | Fun with Numbers | Numbers 21 to 99 |
| 9 | Utsav | Pattern Play |
| 10 | How do I Spend my Day? | Day & Night |
| 11 | How Many Times? | Same-Size Groups |
| 12 | How Much Can We Spend? | Coin Count |
| 13 | So Many Toys | Sort & Count |

### Class 2

**English: Mridang**

| Ch. | Chapter | Games |
|---|---|---|
| Start | Two Letters, One Sound | Sh, Ch, Th, Tr, Fr, St |
| 1 | My Bicycle | Ride My Bicycle |
| 2 | Picture Reading | Read the Picture |
| 3 | It is Fun | Let Us Have Fun, Music Words |
| 4 | Seeing without Seeing | My Five Senses |
| 5 | Come Back Soon | Going and Coming |
| 6 | Between Home and School | On the Way to School, School Words, Word Builder |
| 7 | This is My Town | Places in Town |
| 8 | A Show of Clouds | Cloud Pictures |
| 9 | My Name | Names and Capitals, Word Crossword |
| 10 | The Crow | Birds Around Us |
| 11 | The Smart Monkey | Clever Animals, Animal Words |
| 12 | Little Drops of Water | Save Every Drop |
| 13 | We are all Indians | Our India |

**Maths: Joyful Mathematics**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | A Day at the Beach | Tens & Ones, Skip Counting |
| 2 | Shapes Around Us | Solid Shapes |
| 3 | Fun with Numbers | Numbers to 100, Distance Finder |
| 4 | Shadow Story (Togalu) | Whose Shadow? |
| 5 | Playing with Lines | Lines, Lines, Lines |
| 6 | Decoration for Festival | Festival Sums, The Number Hopper, Lines & Patterns |
| 7 | Rani's Gift | Heavy or Light?, Jugs & Mugs |
| 8 | Grouping and Sharing | Group and Share |
| 9 | Which Season is it? | Months and Seasons, My Funday |
| 10 | Fun at the Fair | Money at the Fair |
| 11 | Data Handling | Read the Chart, Tally Marks |

### Class 3

**English: Santoor**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | Colours | Colour Words |
| 2 | Badal and Moti | Animal Friends |
| 3 | Best Friends | Better Together |
| 4 | Out in the Garden | Play Outdoors |
| 5 | Talking Toys | Toy Shop |
| 6 | Paper Boats | Fold and Float, Context Clues |
| 7 | The Big Laddoo | Big, Bigger, Biggest |
| 8 | Thank God | Being Thankful |
| 9 | Madhu's Wish | If I Had a Wish |
| 10 | Night | Night and Morning |
| 11 | Chanda Mama Counts the Stars | Count the Stars, Sentence Builder |
| 12 | Chandrayaan | Off to the Moon |

**Maths: Maths Mela**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | What's in a Name? | Number Names, Smart Charts |
| 2 | Toy Joy | Toy Shapes |
| 3 | Double Century | Numbers to 200 |
| 4 | Vacation with My Nani Maa | Two-Digit Sums |
| 5 | Fun with Shapes | Sides and Corners, Shapes & Designs |
| 6 | House of Hundreds – I | Hundreds, Tens, Ones |
| 7 | Raksha Bandhan | Area Builder, Times and Share Stories, Can We Share?, Times Table Race, Division Detective, Grid Splitter |
| 8 | Fair Share | Double and Half, Half & Quarter |
| 9 | House of Hundreds – II | Up to 1000, Numbers to 999 |
| 10 | Fun at Class Party! | Measure It |
| 11 | Filling and Lifting | Weigh and Pour, cm, m & kg |
| 12 | Give and Take | Big Sums, Rupee Shop |
| 13 | Time Goes On | Clock and Calendar, Clock Explorer |
| 14 | The Surajkund Fair | Matching Halves |

**EVS: Our Wondrous World**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | Family and Friends | My Family and Neighbours, Family Quiz |
| 2 | Going to the Mela | A Day at the Fair, Which Way? |
| 3 | Celebrating Festivals | Festivals of India |
| 4 | Getting to Know Plants | Know Your Plants, Plant Quiz |
| 5 | Plants and Animals Live Together | Who Lives Where?, Animal Quiz |
| 6 | Living in Harmony | Kind to All Living Things |
| 7 | Water – A Precious Gift | Every Drop Counts, Water Quiz |
| 8 | Food We Eat | Healthy Plate, Food Quiz |
| 9 | Staying Healthy and Happy | Healthy Habits, Games Quiz |
| 10 | This World of Things | What Is It Made Of? |
| 11 | Making Things | How Is It Made? |
| 12 | Taking Charge of Waste | Sort the Waste |

### Class 4

**English: Santoor**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | Together We Can | Team Words |
| 2 | The Tinkling Bells | Being Honest |
| 3 | Be Smart, Be Safe | Road Safety |
| 4 | One Thing at a Time | Do It Well |
| 5 | The Old Stag | How Did They Do It?, Reading Explorer |
| 6 | Braille | Reading by Touch |
| 7 | Fit Body, Fit Mind, Fit Nation | Fit and Strong |
| 8 | The Lagori Champions | Let Us Play Lagori |
| 9 | Hekko | Sounds the Same |
| 10 | The Swing | Up in the Air |
| 11 | A Journey to the Magical Mountains | Mountain Journey, Story Sequencer |
| 12 | Maheshwar | Visit a Historic Town |

**Maths: Maths Mela**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | Shapes Around Us | Faces, Edges, Corners |
| 2 | Hide and Seek | Find It on the Map |
| 3 | Pattern Around Us | Odd, Even, Next, Bricks & Wheels |
| 4 | Thousands Around Us | Four-Digit Numbers, Big Numbers, Number Slide |
| 5 | Sharing and Measuring | Halves & Quarters, Fraction Pie Builder, Fraction Compare |
| 6 | Measuring Length | Fences and Lengths, m, km & ml |
| 7 | The Cleanest Village | Village Sums, Market Day |
| 8 | Weigh it, Pour it | Kilos and Litres |
| 9 | Equal Groups | Times Ten, Equal Share, Table Race |
| 10 | Elephants, Tigers, and Leopards | Round It Off |
| 11 | Fun with Symmetry | Mirror Lines |
| 12 | Ticking Clocks and Turning Calendar | Hours and Minutes, Tick Tick Tick |
| 13 | The Transport Museum | Multiply and Divide |
| 14 | Data Handling | Bar Charts |

**EVS: Our Wondrous World**

| Ch. | Chapter | Games |
|---|---|---|
| 1 | Living Together | Our Community, Changing Times |
| 2 | Exploring Our Neighbourhood | Maps and Places |
| 3 | Nature Trail | Walk in the Forest, Animal Explorer |
| 4 | Growing up with Nature | Nature in Our Life |
| 5 | Food for Health | Food Groups |
| 6 | Happy and Healthy Living | From Farm to Me, Farm to Home |
| 7 | How Things Work | Spin, Float and Sink |
| 8 | How Things are Made | Paper and the 5 Rs |
| 9 | Different Lands, Different Lives | Around India, River Tale |
| 10 | Our Sky | Sun, Moon and Shadows |

### Hindi: not built yet

These are the 76 lessons to cover.

| Book | Lessons | Titles |
|---|---|---|
| Sarangi 1 (Class 1) | 19 | मीना का परिवार, दादा-दादी, रीना का दिन, रानी भी, मिठाई, तीन साथी, वाह, मेरे घोड़े!, खतरे में साँप, आलू की सड़क, झूलम-झूली, भुट्टे, फूली रोटी, मेला, बरखा और मेघा, होली, जन्मदिवस पर पेड़ लगाओ, हवा, कितनी प्यारी है ये दुनिया, चाँद का बच्चा |
| Sarangi 2 (Class 2) | 26 | नीमा की दादी, घर, माला की चाँदी की पायल, माँ, थाथू और मैं, चींटा, टिल्लू जी, तीन दोस्त, दुनिया रंग-बिरंगी, कौन, बैंगनी जोजो, तोसिया का सपना, तालाब, बीज, किसान, मूली, बरसात और मेंढक, शेर और चूहे की दोस्ती, आउट, छुपन-छुपाई, हाथी साइकिल चला रहा था, चार दिशाएँ, चंदा मामा, गिरे ताल में चंदा मामा, सबसे बड़ा छाता, बादल |
| Veena 3 (Class 3) | 18 | सीखो, चींटी, कितने पैर?, बया हमारी चिड़िया रानी!, आम का पेड़, बीरबल की खिचड़ी, मित्र को पत्र, चतुर गीदड़, प्रकृति पर्व फूलदेई, रस्साकशी, एक जादुई पिटारा, अपना-अपना काम, पेड़ों की अम्मा थिमक्का, किसान की होशियारी, भारत, चंद्रयान, बोलने वाली माँद, हम अनेक किंतु एक |
| Veena 4 (Class 4) | 13 | चिड़िया का गीत, बगीचे का घोंघा, नीम, हमारा आहार, आसमान गिरा, जयपुर से पत्र, नकली हीरे, ओणम के रंग, मिठाइयों का सम्मेलन, कैमरा, कविता का कमाल, शतरंज में मात, हमारा आदित्य |

Start with letters and matras, then words, then one game for each lesson. The school should first confirm which Hindi book it uses.

Art, physical education and other activity books are not included, because they are not taught in a computer lab.

## Sources

NCERT's own website would not open for me. Chapter names and topics come from these pages, so **please check them against the printed books**. Two EVS Class 4 pages and the Santoor 3 "Colours" page did not match their titles well, and I could not find topic details for Mridang. Check those first.

- Tiwari Academy: [Class 1](https://www.tiwariacademy.com/ncert-solutions/class-1/), [Class 2](https://www.tiwariacademy.com/ncert-solutions/class-2/), [Class 3](https://www.tiwariacademy.com/ncert-solutions/class-3/), [Class 4](https://www.tiwariacademy.com/ncert-solutions/class-4/)
- Extramarks: [Class 3 Maths](https://www.extramarks.com/studymaterials/cbse/cbse-class-3-maths-syllabus/), [Class 4 Maths](https://www.extramarks.com/studymaterials/ncert-books/ncert-books-class-4-maths/)
