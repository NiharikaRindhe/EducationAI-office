/**
 * English chapter questions, Classes 1–4 (Mridang 1–2, Santoor 3–4).
 *
 * One line per question:   question | right | wrong | wrong [| wrong] // why
 * The right answer is always first; the app mixes the order on screen.
 * `words` are picture–word pairs for "Which word is this?".
 *
 * These are original questions on each chapter's topic and language skill.
 * They are not copied from the books and do not test story details.
 *
 * After editing, run:  node scripts/build-class-1-4-content.mjs
 */
export const ENGLISH = {
  1: [
    { title: 'Two Little Hands', game: 'My Body', icon: '✋', words: '✋ hand,👀 eyes,👂 ear,👃 nose,👄 mouth,🦶 foot,🦷 teeth,🦵 leg', qs: `
We see with our… | 👀 eyes | 👂 ears | 👃 nose // Eyes help us see.
We hear with our… | 👂 ears | 👀 eyes | 🦶 feet // Ears help us hear.
We smell with our… | 👃 nose | ✋ hands | 👂 ears // The nose smells.
We clap with our… | ✋ hands | 🦶 feet | 👃 nose // Two hands go clap, clap.
We walk with our… | 🦶 feet | ✋ hands | 👂 ears // Feet help us walk.
We bite food with our… | 🦷 teeth | 👀 eyes | 👂 ears // Teeth bite and chew.
How many hands do you have? | 2 | 1 | 5 // One, two. Two hands.
One hand. Two… | hands | hand | handes // For more than one, add s.` },
    { title: 'Greetings', game: 'Hello and Thank You', icon: '🙏', words: '🙏 namaste,👋 hello,👩 mother,👨 father,👵 grandmother,👴 grandfather,👶 baby,🧑‍🏫 teacher', qs: `
You meet your teacher in the morning. You say… | Good morning | Good night | Sorry // In the morning we say good morning.
You are going to sleep. You say… | Good night | Good morning | Hello // At bedtime we say good night.
Someone gives you a gift. You say… | Thank you | Sorry | Bye // We say thank you when we get something.
You step on a friend's foot. You say… | Sorry | Thank you | Good night // Sorry shows we did not mean it.
You want a pencil. You say… | Please give me a pencil | Give it | I will take it // Please is a polite word.
You are leaving a friend. You say… | Bye | Hello | Please // We say bye when we go.
Your mother's mother is your… | 👵 grandmother | 👶 baby | 👧 sister // Mother's mother is grandmother.
Which one is a polite word? | Please | No | Go // Please is polite.` },
    { title: 'Picture Time', game: 'Look and Say', icon: '🖼️', words: '🏠 house,🌳 tree,🚗 car,🐶 dog,⚽ ball,🌞 sun,🐦 bird,🚲 cycle', qs: `
Where is the bird? It is in the… | 🌳 tree | 🚗 car | 📖 book // Birds sit in trees.
Which one can fly? | 🐦 bird | 🐶 dog | 🚗 car // A bird has wings.
Which one has wheels? | 🚲 cycle | 🏠 house | 🌳 tree // A cycle has two wheels.
This is ___ ball. | a | an | are // We say a ball.
This is ___ apple. | an | a | are // Apple starts with a, so we say an.
The sun is… | hot | cold | wet // The sun gives us heat.
Which word starts like dog? | door | cat | sun // Dog and door start with d.
Which word starts like ball? | bat | net | cup // Ball and bat start with b.` },
    { title: 'The Cap-seller and the Monkeys', game: 'Caps and Monkeys', icon: '🧢', words: '🧢 cap,🐵 monkey,🌳 tree,🧺 basket,😴 sleep,👨 man,😀 happy,😡 angry', qs: `
Which one do you wear on your head? | 🧢 cap | 👟 shoe | 🧤 glove // A cap goes on the head.
Which animal climbs trees? | 🐵 monkey | 🐟 fish | 🐄 cow // Monkeys climb well.
A person who sells caps is a cap-… | seller | doctor | driver // He sells caps.
Which word sounds like cap? | map | dog | sun // Cap and map end the same way.
Which word sounds like tree? | bee | cat | top // Tree and bee end the same way.
What is the opposite of up? | down | in | big // Up and down are opposites.
Monkeys like to eat… | 🍌 bananas | 👟 shoes | 🪨 stones // Monkeys love fruit.
One monkey. Many… | monkeys | monkey | monkeyes // For many, add s.` },
    { title: 'A Farm', game: 'On the Farm', icon: '🚜', words: '🐄 cow,🐐 goat,🐔 hen,🐎 horse,🐑 sheep,🦆 duck,🚜 tractor,🌾 crop', qs: `
Which animal says moo? | 🐄 cow | 🐔 hen | 🦆 duck // The cow says moo.
Which one says quack? | 🦆 duck | 🐐 goat | 🐎 horse // The duck says quack.
Who gives us eggs? | 🐔 hen | 🐄 cow | 🐎 horse // Hens lay eggs.
Who gives us wool? | 🐑 sheep | 🦆 duck | 🐔 hen // Wool comes from sheep.
Who works on a farm? | 🧑‍🌾 farmer | 🧑‍🏫 teacher | 🧑‍⚕️ doctor // The farmer grows food.
A baby cow is a… | calf | puppy | kitten // A cow's baby is a calf.
A baby dog is a… | puppy | calf | chick // A dog's baby is a puppy.
A cow lives in a… | shed | nest | pond // Cows rest in a shed.` },
    { title: 'Fun with Pictures', game: 'Colours and Shapes', icon: '🎨', words: '🔴 red,🔵 blue,🟢 green,🟡 yellow,⭐ star,🌙 moon,🎈 balloon,✏️ pencil', qs: `
What colour is a leaf? | 🟢 green | 🔴 red | 🔵 blue // Leaves are green.
What colour is a ripe banana? | 🟡 yellow | 🔵 blue | ⚫ black // A ripe banana is yellow.
What colour is a tomato? | 🔴 red | 🔵 blue | ⚪ white // A ripe tomato is red.
Which one is round? | ⚽ ball | 📖 book | 📏 ruler // A ball is round.
Which one do you draw with? | ✏️ pencil | 🥄 spoon | 🧢 cap // We draw with a pencil.
The ball is ___ the table. | on | red | run // On tells us where it is.
Which word names a colour? | blue | jump | fish // Blue is a colour.
What is the opposite of big? | small | tall | red // Big and small are opposites.` },
    { title: 'The Food We Eat', game: 'Yummy Food', icon: '🍚', words: '🍚 rice,🥛 milk,🍌 banana,🥕 carrot,🥚 egg,🍞 bread,🍎 apple,🥔 potato', qs: `
Which one is a fruit? | 🍎 apple | 🥕 carrot | 🍞 bread // An apple is a fruit.
Which one is a vegetable? | 🥔 potato | 🍌 banana | 🥛 milk // A potato is a vegetable.
Which one do we drink? | 🥛 milk | 🍚 rice | 🍞 bread // We drink milk.
What do we do before we eat? | 🧼 wash hands | 😴 sleep | ⚽ play // Clean hands keep us well.
Which food is sweet? | 🥭 mango | 🌶️ chilli | 🧂 salt // A ripe mango is sweet.
I ___ an apple. | eat | drink | wear // We eat apples.
I ___ water. | drink | eat | read // We drink water.
Which word starts like milk? | mango | rice | egg // Milk and mango start with m.` },
    { title: 'The Four Seasons', game: 'Hot, Cold and Rainy', icon: '🌦️', words: '☀️ sun,🌧️ rain,☂️ umbrella,🧣 scarf,🧥 coat,🌸 flower,🍃 leaf,🌬️ wind', qs: `
In which season is it very hot? | ☀️ summer | ❄️ winter | 🌧️ rainy season // Summer is hot.
When do we use an umbrella? | 🌧️ when it rains | 🌙 at bedtime | 🍚 at lunch // An umbrella keeps us dry.
What do we wear in winter? | 🧥 a warm coat | 🩳 thin shorts | 🩴 only slippers // Warm clothes keep us warm.
What feels nice in summer? | 🥤 a cold drink | 🔥 a fire | 🧣 a scarf // Cold drinks cool us.
What is the opposite of hot? | cold | big | wet // Hot and cold are opposites.
What is the opposite of wet? | dry | cold | red // Wet and dry are opposites.
Many flowers bloom in… | spring | night | school // Spring is full of flowers.
Which word sounds like rain? | train | sun | wind // Rain and train end the same way.` },
    { title: "Anandi's Rainbow", game: 'Rainbow Colours', icon: '🌈', words: '🌈 rainbow,☁️ cloud,🌧️ rain,☀️ sun,🎨 paint,🟣 purple,🟠 orange,🦋 butterfly', qs: `
When do we see a rainbow? | 🌦️ rain and sun together | 🌙 at night | ❄️ when it snows // Sunlight and raindrops make a rainbow.
How many colours are in a rainbow? | 7 | 2 | 10 // A rainbow has seven colours.
Where do we see a rainbow? | in the sky | in a bag | under a bed // A rainbow is in the sky.
Which colour is in a rainbow? | 🔵 blue | ⚫ black | 🟤 brown // Blue is one of the seven.
Which word is made of rain and bow? | rainbow | raincoat | elbow // Rain and bow make rainbow.
The sky is… | up high | under water | in a box // We look up to see the sky.
Which word sounds like sky? | fly | sun | red // Sky and fly end the same way.
My name starts with a… letter. | big | small | wet // Names start with a capital letter.` },
  ],
  2: [
    { title: 'My Bicycle', game: 'Ride My Bicycle', icon: '🚲', words: '🚲 bicycle,🔔 bell,🛞 wheel,🛣️ road,🚦 signal,🚌 bus,🛵 scooter,🚂 train', qs: `
How many wheels does a bicycle have? | 2 | 4 | 3 // Bi means two.
Which part do you ring? | 🔔 bell | 🛞 wheel | 🪑 seat // The bell goes ring, ring.
What should you wear on your head when you ride? | 🪖 helmet | 🎩 party hat | 👑 crown // A helmet keeps the head safe.
At a red light you must… | stop | go | run // Red means stop.
Yesterday I ___ my bicycle. | rode | ride | riding // Rode tells us it is over.
The bicycle is mine. It is ___ bicycle. | my | me | I // My shows it belongs to me.
Which word sounds like ride? | side | road | red // Ride and side end the same way.
What is the opposite of fast? | slow | quick | high // Fast and slow are opposites.` },
    { title: 'Picture Reading', game: 'Read the Picture', icon: '🖼️', words: '🏞️ park,🛝 slide,🌳 tree,🐶 dog,🪁 kite,👧 girl,👦 boy,🪑 bench', qs: `
Children are flying a… | 🪁 kite | 🐶 dog | 🪑 bench // We fly a kite in the sky.
The dog is ___ the tree. | under | eat | tall // Under tells us where.
Two boys ___ playing. | are | is | am // For more than one, use are.
The girl ___ reading. | is | are | am // For one girl, use is.
Where do children play on a slide? | 🏞️ in a park | 🏥 in a hospital | 🚌 on a bus // Parks have slides.
Which word tells what someone is doing? | jumping | girl | park // Jumping is an action.
This is Ravi. ___ is my friend. | He | She | It // We use he for a boy.
This is Meena. ___ is my sister. | She | He | They // We use she for a girl.` },
    { title: 'It is Fun', game: 'Let Us Have Fun', icon: '🎉', words: '🎈 balloon,🎂 cake,🏊 swim,💃 dance,🎨 paint,🎵 music,⚽ ball,🎭 mask', qs: `
Which word means happy? | glad | sad | angry // Glad means happy.
Which word sounds like fun? | sun | fan | fin // Fun and sun end the same way.
Which one do you do in water? | 🏊 swim | 🎨 paint | 📖 read // We swim in water.
I like ___ dance. | to | of | at // We say I like to dance.
Let us play ___! | together | yesterday | under // Together means with each other.
What is the opposite of happy? | sad | glad | big // Happy and sad are opposites.
Which mark ends a question? | ? | . | , // A question ends with a question mark.
We ___ having fun. | are | is | am // We use are with we.` },
    { title: 'Seeing without Seeing', game: 'My Five Senses', icon: '👂', words: '👂 ear,👃 nose,👅 tongue,✋ hand,👀 eyes,🌹 rose,🔔 bell,🍋 lemon', qs: `
How do you know a rose is near with eyes shut? | 👃 smell it | 👀 see it | 👅 taste it // The nose smells a rose.
How do you know a bell is ringing? | 👂 hear it | 👃 smell it | 👅 taste it // Ears hear the bell.
How do you know a lemon is sour? | 👅 taste it | 👂 hear it | 👀 see it // The tongue tastes.
How do you know ice is cold? | ✋ touch it | 👂 hear it | 👃 smell it // The skin feels cold.
How many senses do we have? | 5 | 2 | 10 // See, hear, smell, taste and touch.
A friend who cannot see may read by… | ✋ touching dots | 👂 smelling | 👅 tasting // Raised dots are read by touch.
How can we help a friend who cannot see? | Ask, then guide them | Push them | Leave them // Ask first, then help kindly.
Cotton feels… | soft | hard | loud // Cotton is soft to touch.` },
    { title: 'Come Back Soon', game: 'Going and Coming', icon: '🧳', words: '🧳 bag,🚂 train,🚌 bus,🏠 home,✈️ aeroplane,👵 grandmother,💌 letter,📞 phone', qs: `
What is the opposite of come? | go | stay | sit // Come and go are opposites.
Which one travels on tracks? | 🚂 train | 🚌 bus | ✈️ aeroplane // Trains run on tracks.
Which one flies? | ✈️ aeroplane | 🚂 train | 🚌 bus // Aeroplanes fly.
We put clothes in a… | 🧳 bag | 📞 phone | 🥣 bowl // We pack a bag for a trip.
Soon means… | in a short time | never | last year // Soon is not a long wait.
I miss you. I am a little… | sad | hungry | tall // We feel sad when we miss someone.
We wave and say… | goodbye | please | sorry // We say goodbye when someone leaves.
Tomorrow I ___ go home. | will | did | was // Will is for tomorrow.` },
    { title: 'Between Home and School', game: 'On the Way to School', icon: '🏫', words: '🏫 school,🏠 home,🏪 shop,🛣️ road,🌉 bridge,🌳 tree,🚦 signal,🐕 dog', qs: `
Where should you walk? | on the footpath | in the middle of the road | on the tracks // The footpath is safe.
Where do we cross the road? | 🦓 at the zebra crossing | anywhere | behind a bus // Drivers stop at a zebra crossing.
Between home and school means… | in the middle of the two | only at home | only at school // Between is in the middle.
Which way do we look before crossing? | both ways | only up | only down // Look right, left and right again.
The shop is ___ the school. | near | eat | blue // Near tells us where.
I ___ to school every day. | walk | walks | walking // With I, we say walk.
She ___ to school every day. | walks | walk | walking // With she, we say walks.
Which one helps a road cross a river? | 🌉 bridge | 🏪 shop | 🚦 signal // A bridge goes over water.` },
    { title: 'This is My Town', game: 'Places in Town', icon: '🏘️', words: '🏥 hospital,🏦 bank,🏪 shop,🏫 school,🏞️ park,🚉 station,📮 post box,🚒 fire engine', qs: `
Where do we go when we are ill? | 🏥 hospital | 🏦 bank | 🏞️ park // Doctors work in a hospital.
Where do we catch a train? | 🚉 station | 🏪 shop | 🏫 school // Trains stop at a station.
Where do we keep money safe? | 🏦 bank | 🏞️ park | 🏥 hospital // A bank keeps money safe.
Who puts out a fire? | 🧑‍🚒 firefighter | 🧑‍🏫 teacher | 🧑‍🌾 farmer // Firefighters put out fires.
Who treats sick people? | 🧑‍⚕️ doctor | 🧑‍🚒 firefighter | 🧑‍🍳 cook // A doctor treats us.
Where do we post a letter? | 📮 post box | 🗑️ dustbin | 🧺 basket // Letters go in a post box.
Which one is a place? | market | run | happy // A market is a place.
The name of a town starts with a… | capital letter | small letter | number // Names of places start with a capital.` },
    { title: 'A Show of Clouds', game: 'Cloud Pictures', icon: '☁️', words: '☁️ cloud,🌧️ rain,⚡ lightning,🌈 rainbow,🐘 elephant,🚢 ship,🐑 sheep,🌬️ wind', qs: `
A cloud can look like a sheep because it is… | white and fluffy | hard | green // Clouds look soft, like wool.
What falls from dark clouds? | 🌧️ rain | 🍎 apples | ⭐ stars // Dark clouds bring rain.
What moves the clouds? | 🌬️ wind | 🐘 elephants | 🚢 ships // Wind pushes clouds along.
Which word sounds like cloud? | loud | rain | clown // Cloud and loud end the same way.
The cloud looks ___ a ship. | like | is | on // Like compares two things.
Which word tells about a cloud? | white | run | slowly // White describes the cloud.
What is the opposite of dark? | light | black | deep // Dark and light are opposites.
Clouds are made of tiny drops of… | 💧 water | 🥛 milk | 🧂 salt // Clouds are tiny water drops.` },
    { title: 'My Name', game: 'Names and Capitals', icon: '🏷️', words: '👧 girl,👦 boy,🐱 cat,🐶 dog,🌹 rose,🪷 lotus,🦚 peacock,🐅 tiger', qs: `
Which name is written the right way? | Asha | asha | aSha // A name starts with a capital.
Which one is the name of a person? | Kabir | table | mango // Kabir is a person's name.
Which one is the name of a city? | Delhi | river | school // Delhi is a city.
Which one is the name of a day? | Monday | morning | month // Monday is a day.
What is your name? ___ name is Dev. | My | I | Me // We say my name is.
Which word comes first in A B C order? | apple | ball | cat // A comes first.
Which word comes last in A B C order? | zebra | dog | fish // Z is the last letter.
India's national bird is the… | 🦚 peacock | 🦆 duck | 🦉 owl // The peacock is our national bird.` },
    { title: 'The Crow', game: 'Birds Around Us', icon: '🐦‍⬛', words: '🐦‍⬛ crow,🦜 parrot,🦚 peacock,🦉 owl,🦆 duck,🪺 nest,🪶 feather,🐔 hen', qs: `
What colour is a crow? | ⚫ black | 🔴 red | 🟢 green // Crows are black.
Which sound does a crow make? | caw caw | moo | meow // A crow caws.
Which bird can copy our words? | 🦜 parrot | 🐔 hen | 🦆 duck // Parrots copy sounds.
Which bird is awake at night? | 🦉 owl | 🐔 hen | 🦚 peacock // Owls hunt at night.
Where does a bird lay eggs? | 🪺 nest | 🚗 car | 📦 box // Birds lay eggs in a nest.
What covers a bird's body? | 🪶 feathers | hair | scales // Birds have feathers.
A bird uses its beak to… | pick food | hear | walk // The beak picks up food.
The crow ___ on the wall. | sits | sit | sitting // With one crow, we say sits.` },
    { title: 'The Smart Monkey', game: 'Clever Animals', icon: '🐵', words: '🐵 monkey,🐊 crocodile,🌳 tree,🍎 fruit,🌊 river,🐘 elephant,🦊 fox,🐢 turtle', qs: `
Which word means smart? | clever | slow | lazy // Clever means smart.
Where does a crocodile live? | 🌊 in a river | 🌳 on a tree | 🏠 in a house // Crocodiles live in rivers.
Which word tells how the monkey is? | clever | tree | jump // Clever describes the monkey.
A good friend is… | kind | mean | rude // Friends are kind.
What should we do when we are in trouble? | stay calm and think | cry only | give up // Thinking helps us.
The monkey jumped ___ tree to tree. | from | of | at // We say from tree to tree.
What is the past of jump? | jumped | jumping | jumps // Add ed for what is over.
Which animal has a shell? | 🐢 turtle | 🐵 monkey | 🦊 fox // A turtle has a shell.` },
    { title: 'Little Drops of Water', game: 'Save Every Drop', icon: '💧', words: '💧 drop,🌊 ocean,🌧️ rain,🪣 bucket,🚰 tap,🌱 plant,🐟 fish,🥤 glass', qs: `
Many little drops of water make an… | 🌊 ocean | 🏠 house | 📖 book // Small things add up.
What should you do with a dripping tap? | close it | leave it | break it // Closing the tap saves water.
Which saves water? | 🪣 bath with a bucket | 🚿 long shower | 🚰 open tap // A bucket uses less water.
Who needs water to live? | all plants and animals | only fish | only people // Every living thing needs water.
What is the opposite of little? | big | small | tiny // Little and big are opposites.
Which word sounds like drop? | shop | drip | rain // Drop and shop end the same way.
One drop. Many… | drops | drop | dropes // For many, add s.
Water that falls from the sky is… | 🌧️ rain | 🌊 sea | 🚰 tap water // Rain falls from clouds.` },
    { title: 'We are all Indians', game: 'Our India', icon: '🇮🇳', words: '🇮🇳 flag,🐅 tiger,🦚 peacock,🪷 lotus,🥭 mango,🪔 diya,🕌 mosque,🛕 temple', qs: `
What is our country? | India | Delhi | Ganga // Our country is India.
How many colours are the bands on our flag? | 3 | 2 | 5 // Saffron, white and green.
Which colour is at the top of our flag? | 🟠 saffron | 🟢 green | ⚪ white // Saffron is at the top.
What is our national animal? | 🐅 tiger | 🐘 elephant | 🦁 lion // The tiger is our national animal.
What is our national flower? | 🪷 lotus | 🌹 rose | 🌻 sunflower // The lotus is our national flower.
People in India speak… | many languages | one language | no language // India has many languages.
We should treat everyone with… | respect | anger | noise // Respect everyone.
A person from India is an… | Indian | India | Indias // People from India are Indians.` },
  ],
  3: [
    { title: 'Colours', game: 'Colour Words', icon: '🎨', words: '', qs: `
Which word describes the sky? "The sky is blue." | blue | sky | is | the // Blue tells us what kind of sky.
Which word means bright and full of colour? | colourful | colourless | dull | dark // Colourful means full of colour.
What do you get when you mix blue and yellow? | green | red | black | white // Blue and yellow make green.
What do you get when you mix red and yellow? | orange | blue | green | grey // Red and yellow make orange.
Which sentence has a describing word? | I saw a red kite. | I saw it. | I ran. | We play. // Red describes the kite.
Which word rhymes with "bright"? | light | bring | red | brown // Bright and light end the same way.
As white as… | milk | coal | grass | honey // Milk is white.
As black as… | coal | snow | milk | salt // Coal is black.
"Pale" is the opposite of… | dark | light | soft | thin // A pale colour is light, not dark.
Which is spelt correctly? | yellow | yelow | yello | yallow // Yellow has two l's.` },
    { title: 'Badal and Moti', game: 'Animal Friends', icon: '🐕', words: '', qs: `
Which word means staying true to a friend? | loyal | lazy | angry | noisy // A loyal friend stays with you.
Which word means "to shake with cold"? | shiver | jump | shout | smile // We shiver when we are cold.
A deep hole in the ground is a… | pit | hill | roof | wall // A pit is a deep hole.
What is a baby dog called? | puppy | kitten | calf | cub // A dog's baby is a puppy.
The dog barked ___ . Which word fits best? | loudly | blue | tree | three // Loudly tells how it barked.
Which word is a naming word? | rope | pull | loudly | deep // Rope names a thing.
Which word is an action word? | pull | rope | dog | deep // Pull is something we do.
What is the past of "find"? | found | finded | finding | finds // Find changes to found.
People who live near us are our… | neighbours | teachers | visitors | drivers // Neighbours live near us.
If an animal is hurt, the best thing to do is… | tell a grown-up | poke it | chase it | shout at it // A grown-up can help safely.` },
    { title: 'Best Friends', game: 'Better Together', icon: '🤝', words: '', qs: `
Which word means working together? | teamwork | argument | race | secret // A team works together.
Which word means "a fight with words"? | argument | gift | song | game // An argument is a fight with words.
Which joining word fits? "I like tea ___ milk." | and | but | because | or not // And joins two things.
Good, better, … | best | gooder | bestest | well // Good, better, best.
Big, bigger, … | biggest | most big | bigest | more bigger // Double the g and add est.
Which word means the opposite of "friend"? | enemy | neighbour | brother | partner // An enemy is not a friend.
My friend and I… | play together | plays together | playing together | is playing // For two people we say play.
Which shape has three sides? | triangle | circle | square | rectangle // Tri means three.
A wise person… | thinks before acting | never listens | shouts a lot | gives up // Wise people think first.
Choose the kind sentence. | You can go first. | Move away! | That is ugly. | I won't share. // Kind words make friends.` },
    { title: 'Out in the Garden', game: 'Play Outdoors', icon: '🌻', words: '', qs: `
Which word rhymes with "day"? | play | die | dog | dig // Day and play end the same way.
Which word rhymes with "swing"? | sing | swim | song | sun // Swing and sing end the same way.
A ball can… | bounce | read | cook | sing // A ball bounces.
To tug means to… | pull hard | sit down | sleep | whisper // Tug means pull hard.
We go ___ the slide. | down | in | between | of // We go down a slide.
Which sentence is correct? | We are playing outside. | We is playing outside. | We am playing outside. | We be playing outside. // Use are with we.
Which one is a garden tool? | 🪴 watering can | 🥄 spoon | 📏 ruler | 🔑 key // It waters the plants.
What is the opposite of "outside"? | inside | upside | beside | seaside // Outside and inside are opposites.
A fine day is a day with… | good weather | a storm | thunder | floods // Fine means the weather is good.
Which word is an action word? | climb | garden | green | kite // Climb is something we do.` },
    { title: 'Talking Toys', game: 'Toy Shop', icon: '🧸', words: '', qs: `
Which marks show what someone says? | " " | ? | ! | , // Speech marks go around spoken words.
Which one spins? | spinning top | marble bag | toy train | doll // A top spins on its point.
Which toy goes on tracks? | 🚂 toy train | 🧸 teddy bear | 🪁 kite | 🎲 dice // Trains run on tracks.
"Wow" shows that we are… | surprised | sleepy | hungry | ill // We say wow when surprised.
Which mark ends "What a lovely toy"? | ! | ? | , | ; // A strong feeling ends with !
One toy, two… | toys | toies | toyes | toy // Toy just adds s.
One box, two… | boxes | boxs | boxies | box // Words ending in x add es.
One story, two… | stories | storys | storyes | story // Change y to ies.
"Excited" means… | very happy and eager | very tired | a little sad | very quiet // Excited means full of joy.
Which is a compound word? | football | little | happy | running // Foot and ball make football.` },
    { title: 'Paper Boats', game: 'Fold and Float', icon: '⛵', words: '', qs: `
To make a paper boat, we ___ the paper. | fold | cook | plant | pour // We fold paper.
A small river is a… | stream | desert | hill | road // A stream is a small river.
Which one floats? | a dry leaf | a stone | an iron nail | a coin // A leaf is light and floats.
Which word tells the order? "First, fold the paper." | First | fold | the | paper // First tells what to do before the rest.
First, next, then, … | finally | before | yesterday | never // Finally is the last step.
What is the opposite of "sink"? | float | drop | fall | drown // Things float or sink.
A kind child who breaks a toy should… | say sorry | run away | laugh | hide it // Saying sorry is the right thing.
Which word rhymes with "boat"? | coat | boot | bat | but // Boat and coat end the same way.
Which one do we use to cut paper? | ✂️ scissors | 🥄 spoon | 🔑 key | 🖍️ crayon // Scissors cut paper.
The boat sailed ___ the bridge. | under | of | at | with // Under tells where it went.` },
    { title: 'The Big Laddoo', game: 'Big, Bigger, Biggest', icon: '🟠', words: '', qs: `
Big, ___, biggest. | bigger | bigest | more big | bigly // Bigger comes in the middle.
Small, smaller, … | smallest | most small | smaller | smalls // Add est for the most.
Which word means "very, very big"? | huge | tiny | thin | short // Huge means very big.
A laddoo tastes… | sweet | sour | bitter | salty // Laddoos are sweet.
Which word is a sound word? | splash | water | big | sea // Splash sounds like water.
If all the drops were one drop, it would be… | a giant drop | a tiny drop | no drop | a dry drop // All together make something giant.
Which is the largest? | sea | pond | puddle | bucket // The sea is the largest.
Which word describes the laddoo? "I ate a round laddoo." | round | ate | laddoo | I // Round tells its shape.
What is the opposite of "giant"? | tiny | tall | heavy | wide // Giant and tiny are opposites.
Which word rhymes with "sea"? | tree | see-saw | say | sit // Sea and tree end the same way.` },
    { title: 'Thank God', game: 'Being Thankful', icon: '🙏', words: '', qs: `
Where does a king live? | palace | nest | cave | tent // A king lives in a palace.
Which fruit is the heaviest? | 🍉 watermelon | 🍇 grape | 🍒 cherry | 🍓 strawberry // A watermelon is big and heavy.
Which fruit grows in a bunch? | 🍇 grapes | 🍉 watermelon | 🍍 pineapple | 🥭 mango // Grapes grow in bunches.
"Grateful" means… | thankful | angry | hungry | careless // A grateful person says thank you.
Heavy, heavier, … | heaviest | heavyest | most heavy | heavily // Change y to i and add est.
The man who grows crops is a… | farmer | tailor | potter | pilot // A farmer grows crops.
Something we give to make others happy is a… | gift | fight | mess | loss // A gift makes people happy.
Which question word asks about a person? | Who | When | Where | Why // Who asks about a person.
Which question word asks about a place? | Where | Who | What time | How many // Where asks about a place.
Which sentence is polite? | May I come in? | Let me in! | Open it! | Move! // May I is polite.` },
    { title: "Madhu's Wish", game: 'If I Had a Wish', icon: '✨', words: '', qs: `
A wish is something you… | want very much | already ate | threw away | forgot // We wish for what we want.
Which one can we not live without? | 💧 water | 🍬 sweets | 🎮 games | 🧸 toys // Everyone needs water.
Which tree has roots that hang from its branches? | banyan | coconut | neem | mango // Hanging roots are special to the banyan.
What often helps when you have hiccups? | sipping water | running fast | eating more | shouting // Slow sips of water often help.
"Don't" is short for… | do not | did not | does not | do now // The ' stands for the missing o.
"I'm" is short for… | I am | I will | I was | I have // I'm means I am.
Too much sweet food is bad for our… | teeth | shoes | books | hair clips // Sugar harms teeth.
Which sentence is a wish? | I hope it rains today. | It rained. | I am eating. | He ran fast. // Hope tells us it is a wish.
What is the opposite of "endless"? | short | long | large | wide // Something endless never stops.
"Kindness" is made from the word… | kind | king | kid | find // Kind and ness make kindness.` },
    { title: 'Night', game: 'Night and Morning', icon: '🌙', words: '', qs: `
The sun rises in the… | morning | night | evening | midnight // The sun rises in the morning.
The sun sets in the… | evening | morning | noon | midnight // The sun sets in the evening.
Which word rhymes with "night"? | light | note | neat | dark // Night and light end the same way.
Which word rhymes with "hill"? | still | hall | hole | high // Hill and still end the same way.
Which animal wakes up at night? | 🦉 owl | 🐔 hen | 🐄 cow | 🦋 butterfly // Owls are awake at night.
"Still" water is water that is… | not moving | boiling | falling | dirty // Still means not moving.
What is the opposite of "asleep"? | awake | tired | dream | bed // Asleep and awake are opposites.
Which one do we see at night? | ⭐ stars | 🌈 rainbow | 🦋 butterflies | 🌻 open sunflowers // Stars shine at night.
Which word is spelt correctly? | night | nite | nihgt | nigth // Night has a silent gh.
The day before today is… | yesterday | tomorrow | tonight | today // Yesterday came before today.` },
    { title: 'Chanda Mama Counts the Stars', game: 'Count the Stars', icon: '⭐', words: '', qs: `
"Chanda Mama" is a loving name for the… | moon | sun | rain | wind // Chanda is the moon.
Why is it hard to count the stars? | There are too many. | There are only two. | They are red. | They are loud. // The sky has very many stars.
We ___ when we are sleepy. | yawn | clap | shout | jump // A yawn means we are sleepy.
Which word is an action word? | count | moon | bright | star // Count is something we do.
Which word describes the stars? | bright | count | sky | sleep // Bright tells how stars look.
"Twinkle" means to… | shine on and off | fall down | make a noise | grow tall // Stars seem to twinkle.
The moon looks like a full circle on a… | full-moon night | new-moon night | rainy day | morning // It is called a full moon.
Yesterday I ___ ten stars. | counted | count | counting | counts // Add ed for the past.
One child, many… | children | childs | childrens | childes // Child changes to children.
Tears come when we… | cry | laugh a little | sleep | eat // We cry with tears.` },
    { title: 'Chandrayaan', game: 'Off to the Moon', icon: '🚀', words: '', qs: `
"Chandra" means moon. "Yaan" means… | vehicle | star | light | child // Chandrayaan is a moon vehicle.
Which country sent Chandrayaan? | India | Japan | Brazil | Egypt // Chandrayaan is India's mission.
What carries a spacecraft into space? | 🚀 rocket | 🚌 bus | 🚢 ship | 🚂 train // A rocket goes up into space.
A person who studies how things work is a… | scientist | tailor | singer | farmer // Scientists ask and test.
India's space organisation is called… | ISRO | BSNL | NCERT | IRCTC // ISRO builds our rockets.
"Curious" means… | wanting to know more | feeling sleepy | being angry | being late // Curious children ask questions.
Which question word asks for a reason? | Why | Who | Where | When // Why asks for a reason.
The moon goes around the… | Earth | sun only | stars | clouds // The moon goes around the Earth.
Which word names a special person, place or thing? | Chandrayaan | rocket | moon rock | engine // It is a special name, so it has a capital.
"To land" means to… | come down on the ground | fly away | jump high | disappear // The spacecraft landed on the moon.` },
  ],
  4: [
    { title: 'Together We Can', game: 'Team Words', icon: '🤝', words: '', qs: `
A ___ of cows | herd | flock | bunch | team // A group of cows is a herd.
A ___ of birds | flock | herd | pack | bunch // A group of birds is a flock.
A ___ of bees | swarm | herd | bouquet | pack // A group of bees is a swarm.
A ___ of flowers | bouquet | swarm | herd | crowd // Flowers tied together make a bouquet.
A ___ of players | team | bouquet | swarm | herd // Players make a team.
A ___ of wolves | pack | bunch | bouquet | crowd // Wolves hunt in a pack.
The ball is ___ the two boxes. | between | among | into | of // Between is used for two.
"Unite" means to… | come together | go away | break up | forget // Unite means become one.
Which word rhymes with "bond"? | pond | bend | band | bone // Bond and pond end the same way.
To trust someone means to… | believe in them | race them | copy them | ignore them // We trust people we believe in.` },
    { title: 'The Tinkling Bells', game: 'Being Honest', icon: '🔔', words: '', qs: `
Being honest means… | telling the truth | keeping what is not yours | hiding | shouting // An honest person tells the truth.
A shopkeeper gives you ₹10 too much. You should… | give it back | spend it | hide it | tell no one // It is not yours, so give it back.
Tall, taller, … | tallest | most tall | tallier | more taller // Add est to compare many.
Happy, happier, … | happiest | happyest | most happy | happily // Change y to i, then add est.
This bell is ___ than that one. | louder | loud | loudest | more loud // Use er to compare two.
Which is the opposite of "honest"? | dishonest | unhonest | nonhonest | inhonest // Dis makes the opposite.
What is the opposite of "lost"? | found | hidden | gone | last // Lost and found are opposites.
"Tinkle" is a word for a… | light ringing sound | heavy fall | bad smell | bright colour // Small bells tinkle.
A baby goat is called a… | kid | calf | cub | foal // A goat's baby is a kid.
Money you get back after paying is called… | change | charge | cheque | chance // The shopkeeper returns the change.` },
    { title: 'Be Smart, Be Safe', game: 'Road Safety', icon: '🚦', words: '', qs: `
A yellow traffic light means… | get ready to stop | go faster | turn around | park here // Yellow warns us to slow down and stop.
Where is it safest to cross? | zebra crossing | bend in the road | between parked cars | anywhere // Drivers expect people there.
Why wear bright or reflective clothes at night? | so drivers can see you | to stay warm | to run faster | to look tall // Bright things shine in headlights.
Why not use headphones while crossing? | You cannot hear traffic. | They are heavy. | They look bad. | They cost a lot. // Your ears warn you of danger.
Which noun can we count? | cars | water | air | sand // We can say one car, two cars.
Which noun can we NOT count? | milk | cup | road | sign // We say some milk, not one milk.
How ___ water do you drink? | much | many | few | more many // Use much for things we cannot count.
How ___ signs did you see? | many | much | little | any much // Use many for things we count.
"Alert" means… | watchful | sleepy | careless | lost // An alert person watches carefully.
A road sign in a red circle with a line across means… | do not do this | go ahead | hospital ahead | school open // A line across means not allowed.` },
    { title: 'One Thing at a Time', game: 'Do It Well', icon: '✅', words: '', qs: `
In which word is the "l" silent? | calm | cold | milk | help // We say kaam, not kal-m.
In which word is the "l" silent? | walk | wild | belt | gold // We say wawk.
Which word rhymes with "rule"? | cool | rude | roll | rail // Rule and cool end the same way.
"Attention" means… | careful thinking and looking | a loud noise | a long sleep | a quick meal // Pay attention means look and listen.
Which joining word fits? "Finish this ___ start that." | then | but not | because of | so if // Then tells what comes next.
Doing things half-way means… | not finishing them | doing them twice | doing them well | doing them early // Half-way is not complete.
What is the opposite of "useful"? | useless | usefully | using | reuse // Less means without.
A task is a… | piece of work | piece of cake | kind of toy | kind of tree // A task is a job to do.
Which is the best plan? | homework first, then play | play and write together | start five jobs at once | leave it for next week // One thing at a time gets it done.
Which word is spelt correctly? | moment | momment | momant | moement // Mo-ment.` },
    { title: 'The Old Stag', game: 'How Did They Do It?', icon: '🦌', words: '', qs: `
Which word tells HOW? "He walked slowly." | slowly | walked | he | walk // Slowly tells how he walked.
Change "loud" to tell how: He called… | loudly | louder | loudness | loudest // Add ly to tell how.
Change "happy" to tell how: She sang… | happily | happyly | happier | happiness // Change y to i, then add ly.
A stag is a male… | deer | lion | horse | goat // A stag is a deer.
"Greedy" means… | wanting more than you need | sharing with all | being afraid | being tired // Greedy people take too much.
A small hill is a… | hillock | valley | cave | plain // A hillock is a little hill.
"Tender" grass is… | soft | hard | dry | tall // Tender means soft.
When a friend is ill, we should… | care and help | take their food | make noise | stay away and laugh // Good friends help.
What is the opposite of "ill"? | healthy | weak | sick | pale // Ill and healthy are opposites.
"Recover" means to… | get well again | fall down | cover twice | run away // After resting, we recover.` },
    { title: 'Braille', game: 'Reading by Touch', icon: '👆', words: '', qs: `
People read Braille with their… | fingers | eyes | ears | feet // Braille dots are felt by touch.
Braille letters are made of… | raised dots | bright colours | sounds | small pictures // The dots stand up from the page.
Who made the Braille system? | Louis Braille | Isaac Newton | C. V. Raman | Thomas Edison // It is named after Louis Braille.
Each Braille cell can have up to how many dots? | 6 | 2 | 26 | 100 // Two columns of three dots.
Yesterday at 5 o'clock I ___ reading. | was | am | is | were // Use was with I in the past.
They ___ playing when it rained. | were | was | is | am // Use were with they.
While she was ___, the bell rang. | writing | write | wrote | writes // Was and writing go together.
Which is a helpful thing to say to a blind person? | May I help you cross? | Move fast! | Look here! | Why are you slow? // Ask before you help.
"Invent" means to… | make something new | lose something | read aloud | copy // Inventors make new things.
A person who cannot see is… | blind | deaf | silent | lame // Blind means unable to see.` },
    { title: 'Fit Body, Fit Mind, Fit Nation', game: 'Fit and Strong', icon: '🏃', words: '', qs: `
Which word has double letters? | running | playing | singing | reading // Running has nn.
Which word has double letters? | football | guitar | cycle | hockey // Football has oo and ll.
Which word best describes a runner? | fast | square | sour | wooden // A runner is fast.
Which one is played with a stick? | hockey | football | chess | carrom // Hockey uses a stick.
Which one has strings? | sitar | flute | tabla | drum // We pluck the sitar's strings.
Which word rhymes with "mind"? | kind | mint | men | mend // Mind and kind end the same way.
To keep fit, every day we should… | play and move | sit all day | skip meals | sleep late // Moving keeps us strong.
What is the opposite of "strong"? | weak | tough | heavy | brave // Strong and weak are opposites.
A nation is a… | country | street | school | family // India is a nation.
Which sentence is correct? | She plays the guitar. | She play the guitar. | She playing guitar. | She are playing guitar. // With she, add s.` },
    { title: 'The Lagori Champions', game: 'Let Us Play Lagori', icon: '🪨', words: '', qs: `
Lagori is also called seven… | stones | balls | sticks | hoops // Seven flat stones are piled up.
What do players do with the pile of stones? | knock it down with a ball | carry it home | paint it | eat it // Then they build it up again.
Who makes sure players follow the rules? | referee | cook | singer | driver // The referee checks the rules.
Which word means the same as "champion"? | winner | loser | watcher | helper // A champion wins.
"Sportsmanship" means… | playing fair | winning always | shouting | resting // Good players are fair.
If you lose a match, you should… | shake hands and smile | shout | cheat | break the bat // That is good sportsmanship.
Which word means the same as "start"? | begin | end | stop | close // Begin means start.
Which word means the same as "quick"? | fast | slow | late | soft // Quick means fast.
Unscramble T-E-A-M | team | tame | mate | meat // T-e-a-m spells team.
"___!" shouted Ravi. "We won!" | Hurray | Ouch | Sorry | Oops // Hurray shows joy.` },
    { title: 'Hekko', game: 'Sounds the Same', icon: '🐅', words: '', qs: `
They lost ___ ball. | their | there | they're | the're // Their shows it belongs to them.
Put the bag over… | there | their | they're | the // There tells a place.
I have ___ hands. | two | too | to | tow // Two is the number.
I want to come… | too | two | to | toe // Too means also.
He ___ the ball far. | threw | through | throw | thru // Threw is the past of throw.
We walked ___ the tunnel. | through | threw | throw | though // Through means from one side to the other.
I ___ a letter today. | write | right | rite | wright // Write with a pencil.
Turn to the ___ side. | right | write | rite | ride // Right is the other side from left.
Hekko is a game from… | Nagaland | Punjab | Kerala | Goa // It is played in Nagaland.
Yesterday they ___ a new game. | played | play | playing | plays // Add ed for the past.` },
    { title: 'The Swing', game: 'Up in the Air', icon: '🛝', words: '', qs: `
The lamp hangs ___ the table. | above | under | inside | through // Above means higher than.
The cat hides ___ the bed. | under | above | over | between // Under means below.
She sits ___ me on the bench. | beside | into | through | above // Beside means next to.
Which word rhymes with "swing"? | bring | swung | song | bang // Swing and bring end the same way.
Which word rhymes with "wall"? | tall | well | wool | will // Wall and tall end the same way.
"Cattle" are… | cows and bulls | birds | fish | insects // Cows and bulls are cattle.
From very high up, houses look… | tiny | huge | loud | wet // Far things look small.
The countryside has many… | fields | skyscrapers | airports | malls // Fields are in the countryside.
Yesterday I ___ on the swing. | swung | swinged | swing | swinging // Swing changes to swung.
A poem often has words that… | rhyme | bark | melt | float // Rhyming words end the same way.` },
    { title: 'A Journey to the Magical Mountains', game: 'Mountain Journey', icon: '🏔️', words: '', qs: `
I was tired, ___ I kept walking. | but | or | because | so that // But joins two different ideas.
We wore coats ___ it was cold. | because | but | or | and not // Because gives the reason.
Do you want tea ___ milk? | or | but | because | so // Or gives a choice.
We climbed up ___ saw the snow. | and | or | but not | because // And joins two actions.
Which is the highest mountain in the world? | Mount Everest | Nanda Devi | Kangchenjunga | Mount Abu // Everest is the highest.
Which mountains are in the north of India? | the Himalayas | the Nilgiris | the Aravallis | the Alps // The Himalayas are in the north.
Which hairy animal lives in high, cold mountains? | yak | camel | crocodile | peacock // Thick hair keeps the yak warm.
A person who guides climbers in the Himalayas is often a… | Sherpa | sailor | potter | pilot // Sherpas know the mountains well.
"Memories" are things we… | remember | forget | buy | cook // We keep memories in our mind.
One memory, many… | memories | memorys | memoryes | memory // Change y to ies.` },
    { title: 'Maheshwar', game: 'Visit a Historic Town', icon: '🏰', words: '', qs: `
Maheshwar is a town in… | Madhya Pradesh | Kerala | Assam | Punjab // It is in Madhya Pradesh.
Maheshwar stands beside which river? | Narmada | Ganga | Yamuna | Kaveri // The Narmada flows past it.
Which queen ruled from Maheshwar? | Ahilyabai Holkar | Rani Lakshmibai | Razia Sultan | Rani Durgavati // Ahilyabai Holkar ruled there.
Maheshwar is famous for its… | handloom sarees | apples | ships | carpets of snow // Weavers make Maheshwari sarees.
A strong building made to protect a town is a… | fort | hut | tent | shed // A fort has thick walls.
Steps that lead down to a river are called… | ghats | roofs | lanes | gates // Ghats are steps by the river.
A person who makes cloth on a loom is a… | weaver | potter | carpenter | barber // Weavers weave cloth.
"Ancient" means… | very old | very new | very small | very loud // Ancient things are very old.
Which word tells about a place? "a peaceful town" | peaceful | town | a | place // Peaceful describes the town.
When we visit an old monument, we should… | keep it clean | write our names on it | break a piece | leave litter // Monuments belong to everyone.` },
  ],
};
