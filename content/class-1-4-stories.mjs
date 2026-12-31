/**
 * Six stories for each class. Class 1 pages are one or two very short
 * sentences; the reading gets longer each year. All are written for EduAI.
 * Questions use the same format as class-1-4-english.mjs.
 */
export const STORIES = {
  1: [
    { title: 'Mimi and the Ball', icon: '🐱', subject: 'English', pages: ['Mimi is a cat. She has a red ball.', 'The ball rolls and rolls. It goes under the bed.', 'Mimi looks. It is dark. She puts in her paw.', 'Out comes the ball! Mimi is happy.'], qs: `
Who is Mimi? | a cat | a dog | a girl
What colour is the ball? | red | blue | green
Where does the ball go? | under the bed | up a tree | in the pond` },
    { title: 'Five Little Mangoes', icon: '🥭', subject: 'Mathematics', pages: ['There are 5 mangoes on the tree.', 'The wind blows. 1 mango falls down. Now 4 are on the tree.', 'The wind blows again. 1 more falls. Now 3 are on the tree.', 'Tara picks up 2 mangoes. One for her. One for Dadi.'], qs: `
How many mangoes were on the tree at first? | 5 | 2 | 3
How many mangoes fell down? | 2 | 1 | 5
Who gets a mango from Tara? | Dadi | the wind | a cow` },
    { title: 'Rain, Rain!', icon: '🌧️', subject: 'World Around Us', pages: ['Drip, drop! It is raining.', 'Raju takes his umbrella. He does not get wet.', 'The frog has no umbrella. The frog likes the rain!', 'The rain stops. Look up! A rainbow!'], qs: `
What does Raju take? | an umbrella | a ball | a book
Who likes the rain? | the frog | the cat | the hen
What is in the sky at the end? | a rainbow | a kite | a star` },
    { title: 'The Sleepy Sun', icon: '🌞', subject: 'World Around Us', pages: ['The sun wakes up. Birds sing. It is morning.', 'The sun is high. We eat lunch.', 'The sun goes down. The sky is orange.', 'The moon comes. Good night, sun!'], qs: `
When do the birds sing? | in the morning | at night | at lunch
What colour is the sky when the sun goes down? | orange | green | black
Who comes at night? | the moon | the sun | the bird` },
    { title: 'Big Shoes, Small Shoes', icon: '👟', subject: 'Mathematics', pages: ['Papa has big shoes. Anu has small shoes.', 'Anu puts on Papa\'s shoes. Flip, flop! They are too big.', 'Papa tries Anu\'s shoes. They are too small!', 'They laugh and laugh. 2 big shoes and 2 small shoes.'], qs: `
Who has big shoes? | Papa | Anu | the baby
Are Papa's shoes good for Anu? | No, they are too big | Yes | No, they are too small
How many shoes are there in all? | 4 | 2 | 3` },
    { title: 'Share the Roti', icon: '🫓', subject: 'English', pages: ['Bittu has a roti. He sits under a tree.', 'A little bird comes. The bird is hungry.', 'Bittu gives a small piece to the bird.', 'The bird sings a song. Bittu has a new friend.'], qs: `
What does Bittu have? | a roti | a mango | a kite
Who is hungry? | the bird | the tree | the dog
What does the bird do at the end? | sings a song | flies a kite | sleeps` },
  ],
  2: [
    { title: 'The Lost Kitten', icon: '🐈', subject: 'English', pages: ['Zoya heard a soft sound near the gate. "Meow, meow!" It was a tiny white kitten.', 'The kitten was cold and hungry. Zoya gave it some milk and a soft cloth to sit on.', 'Zoya and her mother asked all the neighbours. "Is this your kitten?"', 'Old Mr. Rao smiled. "Snowy! I looked for you all day!" He thanked Zoya and gave her a hug.'], qs: `
Where did Zoya hear the sound? | near the gate | in the school | on the bus
What did Zoya give the kitten? | milk and a soft cloth | a ball | a bell
Whose kitten was it? | Mr. Rao's | Zoya's | the teacher's` },
    { title: 'Ten Laddoos', icon: '🟠', subject: 'Mathematics', pages: ['Nani made 10 laddoos and put them on a plate.', 'Aman ate 2. His sister Riya ate 2. "How many are left?" asked Nani. They counted. 6!', 'Then 3 friends came to play. Each friend ate 1 laddoo.', 'Now only 3 laddoos were left. "One for Nani, one for Mummy and one for Papa," said Riya.'], qs: `
How many laddoos did Nani make? | 10 | 6 | 12
How many were left after Aman and Riya ate? | 6 | 8 | 4
How many laddoos did the 3 friends eat in all? | 3 | 6 | 1` },
    { title: 'The Ant and the Leaf', icon: '🐜', subject: 'World Around Us', pages: ['A little ant fell into a pond. She could not swim. "Help!" she cried.', 'A dove sat on a tree. She dropped a leaf near the ant. The ant climbed on it and floated to the grass.', 'The next day, a hunter came to catch the dove. The ant saw him and bit his foot.', '"Ouch!" he cried. The dove heard him and flew away. The two friends had helped each other.'], qs: `
What did the dove drop? | a leaf | a stone | a feather
Why did the leaf float? | A leaf is light | A leaf is heavy | The pond was dry
How did the ant help the dove? | She bit the hunter's foot | She sang | She cut the tree` },
    { title: 'Why Leaves Are Green', icon: '🍃', subject: 'World Around Us', pages: ['Kabir looked at a leaf. "Why are you green?" he asked. His teacher smiled.', '"Leaves have something green inside them. It helps them catch sunlight."', '"With sunlight, water and air, the leaf makes food for the whole plant. The leaf is the plant\'s kitchen!"', 'Kabir watered the plant. "Now you can cook your lunch," he said.'], qs: `
What does the leaf catch? | sunlight | birds | stones
What is the leaf called in the story? | the plant's kitchen | the plant's shoe | the plant's bed
What did Kabir give the plant? | water | milk | paint` },
    { title: 'Half for You, Half for Me', icon: '🍎', subject: 'Mathematics', pages: ['Meena had one big apple. Her brother Sonu wanted some too.', 'Meena cut it. One piece was big and one was small. "That is not fair!" said Sonu.', 'Mother cut another apple right down the middle. Both pieces were the same.', '"These are halves," said Mother. "Two halves make one whole apple." They both ate happily.'], qs: `
Why did Sonu say it was not fair? | The pieces were not the same size | The apple was red | He was not hungry
What are two same-size pieces called? | halves | circles | tens
How many halves make one whole? | 2 | 1 | 4` },
    { title: 'The Brave Little Lamp', icon: '🪔', subject: 'English', pages: ['One night the lights went out. The whole house was dark. Baby Tia began to cry.', '"I am only a small lamp," said the diya. "What can I do?"', 'Grandmother lit the diya. Its little light filled the room. Tia stopped crying and clapped.', '"Small things can do big work," said Grandmother. The little diya glowed all night.'], qs: `
Why was the house dark? | The lights went out | It was morning | The windows were open
Who lit the diya? | Grandmother | Tia | a neighbour
What does the story tell us? | Small things can do big work | Never light a lamp | Babies always cry` },
  ],
  3: [
    { title: "The Wise Old Owl", icon: '🦉', subject: 'English', pages: [
      "Once upon a time, there was an old owl who lived in a large oak tree. Every day, he watched people around him and listened to their conversations.",
      "He saw a boy helping an old man carry a heavy bag. He also saw a girl sharing her lunch with a friend who had lost hers.",
      "As the days went by, the owl spoke less and less. He only listened. By listening, he learned about how people helped each other and showed kindness.",
      "The owl became wiser every day. The animals in the forest came to him for advice, and he taught them that listening is the key to wisdom.",
    ], qs: `
Where did the wise owl live? | In a large oak tree | In a cave | On a mountain | In a nest
What did the owl do every day? | Watched and listened to people | Slept all day | Flew to the city | Sang songs
What is the lesson of the story? | Listening helps you learn | Speak loudly | Fly fast | Help monkeys` },
    { title: "Monkeys Count Bananas", icon: '🍌', subject: 'Mathematics', pages: [
      "Three monkeys, Chintu, Pintu, and Mantu, went into the deep jungle to search for delicious food. Soon, they found a beautiful wild banana tree!",
      "Chintu plucked 4 yellow bananas. Pintu plucked 3 sweet bananas. Mantu plucked 5 ripe bananas. They stacked them all in a large wooden basket.",
      "They wanted to divide them equally. Let's count them first: 4 bananas + 3 bananas + 5 bananas = 12 bananas in total!",
      "Since they were 3 monkeys, they divided 12 bananas by 3. Each monkey got exactly 4 bananas! They sat down and happily ate their lunch.",
    ], qs: `
How many bananas did Chintu pluck? | 4 bananas | 3 bananas | 5 bananas | 2 bananas
What was the total number of bananas? | 12 bananas | 10 bananas | 8 bananas | 15 bananas
How many bananas did each monkey get? | 4 bananas | 3 bananas | 6 bananas | 5 bananas` },
    { title: "The Little Seed Grows", icon: '🌱', subject: 'World Around Us', pages: [
      "A tiny seed named Pip lay asleep under the warm, brown soil. Pip was very cozy and wanted to sleep forever.",
      "One day, the gentle rain tapped on the soil: pit-pat, pit-pat. Pip drank the cool water and began to stretch.",
      "Then, the bright sun warmed the soil. Pip pushed out a tiny green shoot and reached up, up, up towards the light!",
      "Soon, Pip grew leaves and became a beautiful green plant. Pip learned that seeds need soil, water, and sunlight to grow.",
    ], qs: `
What was the name of the tiny seed? | Pip | Pop | Pip-pat | Seedling
What tapped on the soil to wake Pip? | The gentle rain | A bird | A worm | A wind
What three things do seeds need to grow? | Sunlight, water, soil | Soil, rain, wind | Soil, leaves, stones | Insects, sun, shade` },
    { title: "The Lion and the Mouse", icon: '🦁', subject: 'English', pages: [
      "A tiny mouse accidentally woke up a sleeping lion. The lion was angry and caught the mouse in his huge paw.",
      "The mouse cried, 'Please spare me! One day I might help you!' The lion laughed and let the little mouse go.",
      "A few weeks later, the lion was caught in a hunter's strong net. He roared loudly. The mouse heard him and ran to help.",
      "The mouse chewed through the thick ropes with his sharp teeth and set the lion free. The lion learned that even tiny friends can help.",
    ], qs: `
Who did the tiny mouse wake up? | A sleeping lion | A rabbit | A hunter | A monkey
How did the mouse help the lion? | By chewing the net ropes | By roaring | By calling elephant | By scratching hunter
What is the lesson of the story? | Even tiny friends can help | Lions are mean | Chew everything | Do not sleep` },
    { title: "Where Does Rain Come From?", icon: '💧', subject: 'World Around Us', pages: [
      "Mira stood at the window and watched the rain. 'Where does all this water come from?' she asked her teacher.",
      "Her teacher said the sun warms rivers and ponds. Tiny drops rise into the air like steam from a kettle. That is called evaporation.",
      "High in the sky the drops get cold and join together as clouds. When the clouds get heavy, the water falls back as rain.",
      "Mira smiled. The same water goes up, becomes a cloud, and comes home again. That journey is called the water cycle.",
    ], qs: `
What makes water rise into the air? | The sun warming water | The wind only | Fish swimming | A broom
What are clouds made of? | Tiny water drops | Cotton | Smoke | Leaves
What is the water cycle? | Water going up and coming back as rain | A race | A song | A game` },
    { title: "Sharing the Rotis", icon: '🫓', subject: 'Mathematics', pages: [
      "Ammi made 8 hot rotis for lunch. Arjun and his sister Zara sat at the table, very hungry.",
      "Ammi said, 'Share them fairly. Fair means each of you gets the same number.'",
      "They put the rotis in two plates: one for Arjun, one for Zara. 8 rotis shared by 2 children is 4 rotis each.",
      "Both plates had the same amount. Arjun said, 'Fair sharing is just dividing!' And then they ate.",
    ], qs: `
How many rotis did Ammi make? | 8 | 6 | 10 | 2
How many children shared the rotis? | 2 | 3 | 4 | 8
How many rotis did each child get? | 4 | 2 | 3 | 8` },
  ],
  4: [
    { title: 'The Well That Had No Water', icon: '🪣', subject: 'World Around Us', pages: ['Every summer, the well in Sundarpur village went dry. People walked two kilometres each day to bring water. "It has always been like this," the elders said.', 'Eleven-year-old Leela asked, "Where does the rain go?" She watched during the rainy season. The water ran off the hard ground, down the slope and away.', 'She drew a plan with her teacher. The village dug small pits along the slope and planted trees beside them. When the rain came, the water stayed in the pits and slowly soaked into the soil.', 'The next summer, there was water in the well in May. The elders put up a board: "Leela\'s Question". Below it was written, "Where does the rain go?"'], qs: `
Why was there no water in the well in summer? | Rainwater ran away and did not soak in | People drank too much tea | The well was too small | It never rained
What did Leela do first? | She watched where the rain went | She dug a new well | She left the village | She bought water
How did the pits help? | They let water soak into the soil | They kept animals out | They were for playing | They held fish
Why did the board say "Leela's Question"? | Her question led to the answer | She forgot the answer | She lost a game | She wrote a book` },
    { title: 'The Honest Auto Driver', icon: '🛺', subject: 'English', pages: ['Salim drove an auto in the city. One evening he found a brown bag on the back seat. Inside were papers, a pair of spectacles and a lot of money.', 'His friend said, "Keep it! Nobody will know." Salim looked at the spectacles. "Somebody cannot read tonight because of me," he said.', 'He found an address on one of the papers and drove across the city in the rain. An old teacher opened the door. Her hands shook when she saw the bag. "This is for my operation," she whispered.', 'She offered him a reward. Salim shook his head. "But you may teach my daughter English," he said with a smile. And every Sunday after that, she did.'], qs: `
What did Salim find? | a bag with money and papers | a lost dog | a phone | a box of books
What made Salim think of the owner? | the spectacles | the rain | his auto | the colour of the bag
What was the money for? | an operation | a holiday | a new house | a wedding
Which word best describes Salim? | honest | greedy | careless | lazy` },
    { title: 'The Shopkeeper and the Triangle', icon: '🏪', subject: 'Mathematics', pages: ['Farhan helped at his father\'s shop. One day he had to stack 10 tins in the window. He made one tall tower. Crash! It fell down.', 'He tried two towers of 5. Crash! Then he looked at the hill behind the shop. "A hill is wide at the bottom," he thought.', 'He put 4 tins in the first row, 3 on top, then 2, then 1. It was a triangle! He pushed it gently. It did not fall.', '"4 and 3 and 2 and 1 make 10," said his father. "How many tins do you need for a triangle with 5 at the bottom?" Farhan smiled. He knew.'], qs: `
How many tins were there? | 10 | 5 | 4 | 15
Why did the triangle not fall? | It was wide at the bottom | It was tall | It was glued | It was empty
How many tins were in the second row from the bottom? | 3 | 4 | 2 | 1
How many tins make a triangle with 5 at the bottom? | 15 | 10 | 20 | 5` },
    { title: 'Letters Made of Dots', icon: '👆', subject: 'English', pages: ['Nisha\'s new classmate Joel could not see. On the first day, she did not know what to say to him, so she said nothing.', 'At lunch, she saw his fingers moving over a page with no ink on it, only tiny bumps. He was laughing. "What is so funny?" she asked. "The story," said Joel. "Do you want me to read it to you?"', 'He showed her how six dots can make every letter. She closed her eyes and tried. It was hard! After many tries she found one letter. It was N.', '"That is you," said Joel. The next morning there was a card on his desk. It had five wobbly letters in dots. J-O-E-L, and one extra dot by mistake. He laughed louder than ever.'], qs: `
Why did Nisha say nothing at first? | She did not know what to say | She was angry | She was asleep | She was late
How was Joel reading? | with his fingers | with a phone | with glasses | by listening
How many dots are used to make the letters? | six | two | ten | twenty
What does the story show us? | Being different is no reason not to be friends | Reading is only for some | Cards are costly | Never ask questions` },
    { title: 'The Night the Turtles Came', icon: '🐢', subject: 'World Around Us', pages: ['Every year, thousands of Olive Ridley turtles swim to the beaches of Odisha to lay eggs. Babu lived in a village beside one of those beaches.', 'One night, tiny turtles broke out of the sand. They should have crawled to the sea, where the moon shone on the water. But they were going the wrong way, towards the bright lights of the village!', 'Babu ran from door to door. "Please switch off your lights!" One by one, the houses went dark. Children stood in a line to keep dogs away.', 'Slowly the little turtles turned around. They followed the moonlight to the waves. "Come back when you are big," Babu called softly.'], qs: `
Why do the turtles come to the beach? | to lay eggs | to eat fish | to sleep | to meet people
Why did the baby turtles go the wrong way? | The village lights confused them | They were hungry | It was raining | A dog called them
What did Babu ask people to do? | switch off their lights | come and dance | catch the turtles | go to sleep
What did the turtles follow to the sea? | moonlight | a boat | Babu | music` },
    { title: 'A Fair Price', icon: '🧵', subject: 'Mathematics', pages: ['Amma sold cotton bags at the Sunday market. Each bag cost her ₹30 to make, and she sold it for ₹50.', '"How much do you earn on one bag?" asked Ila. "You tell me," said Amma. Ila thought, "50 take away 30 is 20."', 'By evening they had sold 8 bags. A man came and said, "Give me the last two for ₹20 each." Ila did the sum in her head. "That is less than the cost, sir. We would lose ₹10 on each bag."', 'The man looked surprised. Then he laughed and paid the full price. "Your daughter counts better than my shopkeeper," he said.'], qs: `
How much did one bag cost to make? | ₹30 | ₹50 | ₹20 | ₹80
How much did Amma earn on one bag? | ₹20 | ₹30 | ₹50 | ₹10
How much did they earn on the first 8 bags? | ₹160 | ₹400 | ₹80 | ₹240
Why did Ila say no to ₹20? | It was less than the cost of the bag | The man was rude | The bags were torn | It was late` },
  ],
};
