import type { NewActivity } from './parse';

/** Maths Mela, Santoor and Our Wondrous World, Class 5. */
export const NEW_CLASS_5: Record<string, NewActivity> = {
  'c5-maths-4': { name: 'Odd, Even, Palindrome', icon: '🔢', description: 'Odd and even numbers, consecutive numbers and palindromes.', qs: `
Which number is even? | 468 | 351 | 777 | 209 // An even number ends in 0, 2, 4, 6 or 8.
odd + odd is always | even | odd | a multiple of 10 | a palindrome // 3 + 5 = 8.
odd + even is always | odd | even | zero | a multiple of 5 // 3 + 4 = 7.
A palindrome reads the same forwards and backwards. Which one is a palindrome? | 4,554 | 4,545 | 5,454 | 4,455 // Reverse 4554 and you get 4554.
? What is the next palindrome after 121? => 131 // 1-3-1 reads the same both ways.
Three consecutive numbers add up to 33. Which are they? | 10, 11, 12 | 11, 12, 13 | 9, 11, 13 | 10, 12, 14 // 10 + 11 + 12 = 33.
? How many even numbers are there from 1 to 20? => 10 ; ten // 2, 4, 6 ... 20.
34 + 43 is | 77, a palindrome | 77, not a palindrome | 87 | 67 // Adding a number to its reverse can give a palindrome.
Which sum is odd? | 45 + 32 | 45 + 31 | 44 + 32 | 13 + 27 // Odd + even is odd.
? The number just before 1,000 is => 999 // Count back one.` },
  'c5-maths-5': { name: 'Kilometres and Metres', icon: '📏', description: 'Estimate, compare and convert lengths and distances.', qs: `
Which unit is best for the distance between two cities? | kilometre | metre | centimetre | millimetre // Long distances are measured in km.
? 1 km = ____ m => 1000 ; 1,000 ; 1000 m // Kilo means a thousand.
3 km 250 m is the same as | 3,250 m | 325 m | 32,500 m | 3,025 m // 3,000 + 250.
? 450 cm = 4 m and ____ cm => 50 ; 50 cm // 4 m is 400 cm.
Which is the longest? | 2 km | 1,800 m | 1 km 900 m | 999 m // 2 km = 2,000 m.
1 cm has how many millimetres? | 10 | 100 | 1,000 | 5 // Look at the small marks on a scale.
Riya walks 750 m to school and the same way back. How far does she walk? | 1 km 500 m | 1 km 50 m | 750 m | 15 km // 750 + 750 = 1,500 m.
? A rope of 5 m is cut into pieces of 50 cm. How many pieces? => 10 ; ten // 500 ÷ 50 = 10.
The height of a school door is about | 2 m | 2 cm | 20 m | 2 km // A door is a bit taller than a grown-up.
4 km − 1 km 600 m = | 2 km 400 m | 3 km 400 m | 2 km 600 m | 3 km 600 m // 4,000 − 1,600 = 2,400 m.` },
  'c5-maths-9': { name: 'Division at the Farm', icon: '🥥', description: 'Divide, find remainders, and check with multiplication.', qs: `
In 84 ÷ 7 = 12, the divisor is | 7 | 84 | 12 | 0 // The divisor is the number we divide by.
In 84 ÷ 7 = 12, the quotient is | 12 | 7 | 84 | 77 // The quotient is the answer.
? 144 coconuts are packed 12 in a sack. How many sacks? => 12 ; 12 sacks // 12 × 12 = 144.
What is the remainder when 50 is divided by 8? | 2 | 6 | 0 | 8 // 8 × 6 = 48, and 2 are left.
? 325 ÷ 5 = => 65 // 65 × 5 = 325.
The remainder is always | smaller than the divisor | bigger than the divisor | equal to the quotient | an even number // If it were bigger, we could divide once more.
Dividend = divisor × quotient + | remainder | divisor | quotient | 1 // This is how we check a division.
A farmer puts 100 coconuts equally into 9 baskets. How many are left over? | 1 | 9 | 11 | 0 // 9 × 11 = 99.
? 2,400 ÷ 100 = => 24 // Take away two zeros.
Each tree gives 65 coconuts. How many do 20 trees give? | 1,300 | 130 | 1,250 | 850 // 65 × 20 = 1,300.` },
  'c5-maths-12': { name: 'Seconds, Minutes, Hours', icon: '⏱️', description: 'Read time, convert units and find how long things take.', qs: `
? 1 minute = ____ seconds => 60 ; 60 seconds ; sixty // The seconds hand goes round once.
3 minutes 20 seconds is | 200 seconds | 320 seconds | 180 seconds | 230 seconds // 3 × 60 + 20 = 200.
A race started at 9:45 and ended at 10:10. How long did it take? | 25 minutes | 35 minutes | 55 minutes | 15 minutes // 15 minutes to 10:00, then 10 more.
Runner A took 58 s, B took 1 min 2 s, C took 61 s. Who won? | A | B | C | A and C together // The smallest time wins: 58 s.
? How many minutes are in 2 hours? => 120 ; 120 minutes // 60 + 60.
Which takes about one second? | one clap | brushing your teeth | a school day | boiling rice // A clap is very quick.
3:30 p.m. on a 24-hour clock is | 15:30 | 13:30 | 3:30 | 17:30 // Add 12 to the hour after noon.
? How many seconds are in half a minute? => 30 ; 30 seconds // Half of 60.
A film of 2 hours 15 minutes starts at 4:00 p.m. It ends at | 6:15 p.m. | 6:45 p.m. | 5:15 p.m. | 2:15 p.m. // Two hours takes us to 6:00, then 15 minutes.
150 minutes is the same as | 2 h 30 min | 1 h 50 min | 2 h 50 min | 3 h 30 min // 120 minutes is 2 hours, and 30 are left.` },

  'c5-world-2': { name: 'River Journey', icon: '🏞️', description: 'How a river begins, what it gives us and how to keep it clean.', qs: `
Where do many big rivers of north India begin? | in the mountains | in the sea | in a desert | in a lake in Delhi // Melting snow and springs feed them.
The place where a river begins is its | source | mouth | bank | dam // Source means the start.
Where does the Ganga meet the sea? | Bay of Bengal | Arabian Sea | Red Sea | Lake Chilika // It forms a delta there.
? A small river that joins a bigger river is called a ____. => tributary ; tributaries // The Yamuna is a tributary of the Ganga.
Why did people settle near rivers long ago? | for water and good soil | to see boats | to stay cold | to hide // Farming needs both.
A wall built across a river to store water is a | dam | bridge | canal | jetty // Dams also help make electricity.
What harms a river the most? | waste from homes and factories | rain | fish | boats with sails // Dirty water kills fish and makes people ill.
The land beside a river is its | bank | peak | shore of the sea | roof // We walk along the river bank.
? Too much rain can make a river overflow. This is a ____. => flood ; floods // Flood water can cover homes and fields.
Which river flows west, into the Arabian Sea? | Narmada | Godavari | Krishna | Kaveri // Most big southern rivers flow east. The Narmada flows west.` },
  'c5-world-5': { name: 'Our Vibrant Country', icon: '🇮🇳', description: 'Languages, food, dance and symbols that make up India.', qs: `
Which dance is from Kerala? | Kathakali | Bhangra | Garba | Bihu // Kathakali dancers wear painted faces and big costumes.
Which dance is from Punjab? | Bhangra | Kathakali | Odissi | Ghoomar // Bhangra is danced at harvest time.
Our national anthem was written by | Rabindranath Tagore | Mahatma Gandhi | Sarojini Naidu | Premchand // It is Jana Gana Mana.
? What is India's national bird? => peacock ; the peacock ; Indian peacock // Its long feathers open like a fan.
How many spokes does the wheel on our flag have? | 24 | 12 | 32 | 8 // It is the Ashoka Chakra.
Idli and dosa are dishes from the | south | north-east | far north | Thar Desert // They are made from rice and dal.
The band in the middle of our flag is | white | saffron | green | blue // Saffron is on top and green below.
India's Independence Day is on | 15 August | 26 January | 2 October | 5 September // We became free in 1947.
? What is the capital of India? => New Delhi ; Delhi // Parliament is there.
"Unity in diversity" means we are | different but one | all the same | always apart | from one state // Many ways of life, one country.` },
  'c5-world-8': { name: 'From Fibre to Clothes', icon: '👕', description: 'Where cloth comes from and how it is made.', qs: `
Cotton comes from a | plant | sheep | worm | rock // Cotton bolls grow on the cotton plant.
Silk comes from | silkworms | goats | cotton plants | spiders' eggs // The silkworm spins a cocoon.
Wool comes from | sheep | silkworms | jute | coconut // A sheep's coat is cut and spun.
? Twisting fibre into a long thread is called ____. => spinning // A charkha is used for spinning.
Making cloth from threads on a loom is | weaving | spinning | dyeing | stitching // Threads cross over and under.
What is the right order? | fibre, yarn, cloth, dress | cloth, fibre, dress, yarn | yarn, dress, fibre, cloth | dress, cloth, yarn, fibre // Fibre is spun, then woven, then stitched.
Giving colour to cloth is called | dyeing | knitting | spinning | ironing // Dyes can come from plants too.
Khadi is cloth that is | hand-spun and hand-woven | made of plastic | knitted by machine | made of leather // Gandhiji spun khadi.
Which clothes suit a hot, sticky day? | loose cotton | thick wool | leather | a raincoat // Cotton soaks up sweat.
? Name the machine or frame used to weave cloth. => loom ; handloom // Weavers work at a loom.` },
  'c5-world-9': { name: 'Rhythms of Nature', icon: '🌗', description: 'Day and night, seasons, and how living things follow them.', qs: `
Day and night happen because the Earth | spins on its axis | goes round the Moon | stops at night | moves away from the Sun // The side facing the Sun has day.
? How many hours does the Earth take to spin once? => 24 ; 24 hours ; twenty-four // That is one day.
About how long does the Earth take to go round the Sun? | one year | one month | one day | ten years // About 365 days.
Which season brings the most rain to most of India? | monsoon | winter | spring | autumn // It begins around June.
Birds that fly far away when the season changes are | migratory | flightless | tame | nocturnal // They look for food and warmth.
An animal that is active at night is | nocturnal | seasonal | extinct | domestic // Owls and bats are nocturnal.
Which flower opens in the morning and turns to the light when young? | sunflower | rose | jasmine | marigold // It follows the Sun across the sky.
Trees that drop all their leaves in one season do it mainly to | save water | grow taller | make noise | scare birds // Less water is lost through leaves.
? The shape of the Moon we see changes over about one ____. => month // From new moon to full moon and back.
Farmers sow rice when the rains come because rice needs | a lot of water | dry sand | snow | shade // Fields are kept flooded.` },
  'c5-world-10': { name: 'Our Shared Home', icon: '🌍', description: 'Earth, its living things, and how we can look after them.', qs: `
About how much of the Earth's surface is water? | nearly three-quarters | about one-tenth | half | none // That is why it looks blue from space.
Which planet do we live on? | Earth | Mars | Venus | Jupiter // It is the only one we know with life.
Cutting down many trees leads to | loss of animal homes | more rain | cleaner air | cooler days // It also washes away soil.
? What layer of air is around the Earth? => atmosphere ; the atmosphere // It lets us breathe and keeps us warm.
Which is the best way to deal with an old glass jar? | use it again | bury it | throw it in a river | burn it // Reuse comes before recycling.
World Environment Day is on | 5 June | 14 November | 1 January | 15 August // Many schools plant trees on this day.
Which one is a clean source of energy? | sunlight | coal | petrol | diesel // It makes no smoke.
Animals that no longer live anywhere on Earth are | extinct | nocturnal | endangered | wild // The dodo is extinct.
? Name the gas we breathe in to stay alive. => oxygen // Plants give it out in sunlight.
What can a child do to save electricity? | switch off fans when leaving | leave lights on | keep the fridge open | charge a phone all night // Small habits add up.` },

  'c5-santoor-1': { name: 'Looking for Papa’s Spectacles', icon: '👓', description: 'Words about lost things, and where things are.', qs: `
"Spectacles" is another word for | glasses | gloves | slippers | keys // We wear them to see clearly.
His glasses were ____ his head all the time! | on | between | among | into // On top of his head.
"Forgetful" describes a person who | often forgets | never forgets | eats a lot | sings well // Forget + ful.
? One pair of scissors, two ____ of scissors. => pairs // Add s to pair.
Which sentence is a question? | Where are my glasses? | I found them. | Look there! | They are broken. // It asks something and ends with ?.
"Search" means the same as | look for | throw away | buy | clean // We search when something is lost.
We looked everywhere, ____ we could not find them. | but | or | because | so // But joins two opposite ideas.
The opposite of "lost" is | found | hidden | broken | new // Lost and found.` },
  'c5-santoor-2': { name: 'Gone with the Scooter', icon: '🛵', description: 'Action words, time words and safe riding.', qs: `
Which is the past of "ride"? | rode | rided | ridden have | riding // Ride, rode, ridden.
A person who steals is a | thief | driver | tailor | guard // One thief, two thieves.
? One thief, many ____. => thieves // Change f to v and add es.
Which word tells WHEN? | yesterday | quickly | outside | scooter // Yesterday is a time word.
A scooter rider must always wear a | helmet | scarf | watch | tie // A helmet protects the head.
"Suddenly" means | without warning | very slowly | every day | politely // It happens all at once.
She parked the scooter ____ the shop. | in front of | among | during | since // It tells where.
? The past of "go" is ____. => went // Go, went, gone.` },
  'c5-santoor-3': { name: 'Rainbow Words', icon: '🌈', description: 'Rhymes, describing words and the seven colours.', qs: `
Which word rhymes with "bow" as in rainbow? | snow | now | bough | how // Bow in rainbow sounds like "bo".
How many colours does a rainbow have? | seven | five | nine | three // Violet, indigo, blue, green, yellow, orange, red.
Which word describes the sky after rain? | clear | cleared | clearly | clearing // Clear tells what kind of sky.
As colourful as a | rainbow | stone | shadow | cloud of smoke // We compare using as ... as.
? Rain + bow = ____. => rainbow // Two words join to make one.
Lines that end with the same sound | rhyme | freeze | question | whisper // Many poems rhyme.
Bright, brighter, ... | brightest | more bright | brightly | brightness // Add est for the most.
A poem is written in | lines and verses | columns of sums | a table | recipes // A group of lines is a verse.` },
  'c5-santoor-4': { name: 'Words of a Wise Parrot', icon: '🦜', description: 'Opposites, story words and wise choices.', qs: `
"Wise" means | having good sense | very loud | very small | full of feathers // A wise person thinks well.
The opposite of "wise" is | foolish | clever | old | kind // Wise and foolish.
The opposite of "free" is | caged | flying | light | open // A caged bird cannot fly away.
? The noun made from "wise" is ____. => wisdom // Wise people have wisdom.
Which marks show what someone says? | " " | ( ) | ? | ; // Speech marks.
A story that teaches a lesson using animals is a | fable | diary | recipe | notice // The lesson is called the moral.
The parrot spoke ____ to the merchant. | cleverly | clever | cleverness | more clever // It tells how it spoke.
Choose the right word: The bird flapped ____ wings. | its | it's | it is | their's // Its shows it belongs to the bird.` },
  'c5-santoor-5': { name: 'Frog Song', icon: '🐸', description: 'Sound words, rhymes and life near water.', qs: `
Which sound does a frog make? | croak | bark | chirp | roar // Croak sounds like a frog.
A young frog with a tail is a | tadpole | puppy | calf | cub // Tadpoles live in water.
Which word is a sound word? | splash | pond | green | leaf // It sounds like what it means.
Which word rhymes with "hop"? | stop | hope | shape | hat // Hop and stop end the same way.
? The frog jumped ____ the pond. (in / into) => into // Into shows movement.
"Damp" means | a little wet | very hot | broken | noisy // Frogs like damp places.
The opposite of "deep" is | shallow | wide | long | wet // A puddle is shallow.
Which is correct? | Frogs live near water. | Frogs lives near water. | Frogs living near water. | Frog live near water. // Many frogs live.` },
  'c5-santoor-6': { name: 'What a Tank!', icon: '🛢️', description: 'Exclamations, amounts and saving water.', qs: `
"What a tank!" shows | surprise | a question | a command | a rule // It ends with an exclamation mark.
Which mark ends an exclamation? | ! | ? | , | . // It shows strong feeling.
How ____ water is in the tank? | much | many | few | any // We cannot count water, so we use much.
How ____ buckets do we need? | many | much | little | more much // We can count buckets.
? A tank that is full right to the top starts to ____. (overflow / shrink) => overflow ; overflows // Over + flow.
"Enormous" means | very big | very old | very clean | very near // An enormous tank holds a lot.
Which sentence gives an order? | Close the tap. | The tap is open. | Is the tap open? | What a tap! // It tells someone to do something.
We should save water ____ it is precious. | because | but | or | until // Because gives the reason.` },
  'c5-santoor-7': { name: 'Gilli Danda', icon: '🏏', description: 'Game words, the past tense and playing fair.', qs: `
Gilli danda is played with | two sticks | a bat and ball | a net | dice // A small stick and a long one.
Which is the past of "hit"? | hit | hitted | hited | hitting // Hit does not change.
Which is the past of "throw"? | threw | throwed | thrown up | through // Throw, threw, thrown.
Someone who plays with you on the same side is a | teammate | rival | referee | visitor // You help each other.
? The opposite of "win" is ____. => lose // One o, not two.
Playing by the rules is called | fair play | foul play | time out | extra time // Fair players are respected.
He plays better ____ me. | than | then | that | from // Than is used to compare.
Which word is an adverb? | skilfully | skill | skilful | skills // It tells how someone plays.` },
  'c5-santoor-8': { name: 'The Panchayat Decides', icon: '⚖️', description: 'Words about fairness, and joining ideas.', qs: `
A panchayat is a village | council | market | school | temple // It settles village matters.
"Decision" comes from the verb | decide | divide | describe | deny // We decide, and that is a decision.
A fair judge listens to | both sides | friends only | the loudest person | nobody // Then the judge decides.
? "Justice" means being ____ to everyone. (fair / rude) => fair // Fair treatment for all.
Both men told the truth, ____ the elders were pleased. | so | but | or | unless // So shows the result.
The opposite of "guilty" is | innocent | angry | poor | brave // An innocent person did no wrong.
A quarrel is | an angry argument | a kind of meal | a promise | a holiday // The elders settled the quarrel.
Which sentence is correct? | Neither boy was wrong. | Neither boys was wrong. | Neither boy were wrong. | Neither boy are wrong. // Neither takes a singular verb.` },
  'c5-santoor-9': { name: 'People at Work', icon: '🧑‍🔧', description: 'Names of jobs, and words for wishes.', qs: `
"Vocation" means a person's | work or calling | holiday | house | voice // It is the work you feel meant to do.
A person who sells things from a basket or cart is a | hawker | sailor | pilot | judge // Hawkers call out their wares.
A person who looks after a garden is a | gardener | guard | grocer | goldsmith // Garden + er.
? A person who teaches is a ____. => teacher // Teach + er.
A person who guards a street at night is a | watchman | milkman | fisherman | postman // He keeps watch.
"I wish I ____ a pilot." | were | am | is | be // We use were for wishes.
Which word names a job AND ends in -ist? | dentist | baker | driver | tailor // A dentist treats teeth.
All honest work should be | respected | hidden | laughed at | avoided // Every job helps someone.` },
  'c5-santoor-10': { name: 'Glass Bangles', icon: '💫', description: 'Describing words, sounds and careful hands.', qs: `
Glass is easy to break. It is | fragile | flexible | woollen | sour // Handle it with care.
Bangles that touch make a ____ sound. | tinkling | roaring | barking | thudding // Tinkle is a light, ringing sound.
A person who makes things by hand with skill is a | craftsperson | customer | spectator | passenger // Craft is skilled work.
? A bangle is worn on the ____. (wrist / ankle / neck) => wrist // It goes round the arm near the hand.
Which describing words go in the right order? | small red bangles | red small bangles | bangles small red | red bangles small // Size comes before colour.
The furnace was very hot, ____ the workers were careful. | so | because | or | but not // So shows the result.
"Glitter" means to | shine with small flashes | break into bits | melt slowly | roll away // Glass glitters in the light.
Which is the plural of "glass" (for drinking)? | glasses | glass's | glassies | glass // Words ending in ss add es.` },
};
