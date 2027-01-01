import type { NewActivity } from './parse';

/** Ganita Prakash, Curiosity, Exploring Society and Poorvi, Class 6. */
export const NEW_CLASS_6: Record<string, NewActivity> = {
  'c6-maths-1': { name: 'Number Patterns', icon: '🔺', description: 'Square, triangular and other number sequences, and their pictures.', qs: `
What comes next: 1, 3, 6, 10, 15, ... | 21 | 20 | 25 | 18 // Add 2, 3, 4, 5, then 6.
1, 4, 9, 16, 25 are called | square numbers | triangular numbers | prime numbers | cube numbers // 1×1, 2×2, 3×3 and so on.
? What is the next square number after 49? => 64 // 8 × 8.
1 + 3 + 5 + 7 = | 16 | 15 | 14 | 12 // Adding the first four odd numbers gives 4 × 4.
Which list is powers of 2? | 1, 2, 4, 8, 16 | 2, 4, 6, 8, 10 | 1, 2, 3, 4, 5 | 1, 4, 9, 16, 25 // Each number is double the last.
? 1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1 = => 25 // Counting up to 5 and back gives 5 × 5.
Two triangular numbers next to each other add up to a | square number | prime number | cube | power of 2 // 6 + 10 = 16.
1, 8, 27, 64 are | cubes | squares | triangular numbers | odd numbers // 1³, 2³, 3³, 4³.
What comes next: 2, 6, 18, 54, ... | 162 | 108 | 72 | 60 // Multiply by 3 each time.
? The Virahanka–Fibonacci numbers begin 1, 2, 3, 5, 8, 13. What is next? => 21 // 8 + 13.` },

  'c6-science-1': { name: 'Thinking Like a Scientist', icon: '🔬', description: 'Ask, guess, test and share: how science works.', qs: `
What does a scientist do first? | asks a question | writes the answer | buys a machine | throws data away // Science starts with curiosity.
A sensible guess that we can test is a | hypothesis | result | rumour | title // We test it with an experiment.
To test if plants need light, keep one in light and one in the dark. Everything else should be | the same | different | hidden | changed daily // Then only light can explain the difference.
If the result does not match your guess, you should | think again and test again | change the result | hide it | give up // Being wrong teaches us too.
? A test done to check an idea is an ____. => experiment // We watch and measure carefully.
A pen stops writing. Which is the scientific next step? | check if the ink is finished | shout at it | call it unlucky | throw it at once // Test the most likely reason.
Watching carefully and noting what you see is | observation | imagination | conclusion | decoration // Good notes help others check.
Who can do science? | anyone who asks and tests | only people in white coats | only adults | only teachers // A cook testing salt is doing science.
? The answer we reach after an experiment is the ____. => conclusion // It must match the evidence.
Why do scientists repeat an experiment? | to be sure of the result | to waste time | to use more water | to make it longer // One result could be a mistake.` },
  'c6-science-7': { name: 'Hot, Cold, How Much?', icon: '🌡️', description: 'Thermometers, scales and reading temperature.', qs: `
Which tool measures temperature? | thermometer | barometer | ruler | balance // It gives a number, not just hot or cold.
Normal human body temperature is about | 37 °C | 98 °C | 25 °C | 42 °C // That is 98.6 °F.
? At what temperature in °C does pure water boil at sea level? => 100 ; 100 °C ; 100°C // It freezes at 0 °C.
A clinical thermometer usually reads from | 35 °C to 42 °C | 0 °C to 100 °C | −10 °C to 110 °C | 50 °C to 80 °C // It is made only for the human body.
Why is touch not a good way to measure temperature? | it can mislead us | it is too slow | it is always wrong by 5 °C | hands cannot feel heat // Lukewarm water feels hot to a cold hand.
? The SI unit of temperature is the ____. => kelvin ; K // Scientists use kelvin.
While reading a laboratory thermometer, your eye should be | level with the liquid | above it | below it | closed // Otherwise the reading is wrong.
Why do we not use a clinical thermometer in boiling water? | it may break | it is too long | it is too cheap | water hides it // It is made for up to 42 °C.
0 °C is the temperature at which water | freezes | boils | turns to steam | disappears // Ice melts at the same temperature.
A child has 39 °C. The child has | a fever | a normal temperature | a cold body | no illness // Anything above about 37.5 °C is raised.` },
  'c6-science-12': { name: 'Beyond Earth', icon: '🪐', description: 'Stars, planets, the Moon and our place in space.', qs: `
Which is a star? | the Sun | Venus | the Moon | Mars // Stars make their own light.
How many planets go around the Sun? | 8 | 9 | 7 | 12 // Pluto is now called a dwarf planet.
? Which planet is closest to the Sun? => Mercury // Then Venus, Earth, Mars.
Which planet is called the Red Planet? | Mars | Jupiter | Saturn | Neptune // Its soil has rusty iron.
Which is the largest planet? | Jupiter | Earth | Saturn | Uranus // It is bigger than all the others together.
A group of stars that seems to make a pattern is a | constellation | galaxy | comet | satellite // Orion is one.
? Our galaxy is called the ____. => Milky Way ; the Milky Way ; Akash Ganga // In India it is also Akash Ganga.
The Pole Star is useful because it always shows | north | the time | the weather | the Moon // It hardly moves in our sky.
The Moon is Earth's | natural satellite | star | planet | comet // It goes around the Earth.
Why can we not see stars in the day? | sunlight is too bright | they go away | they are switched off | clouds hide them always // They are still there.` },

  'c6-society-5': { name: 'Names of India', icon: '🇮🇳', description: 'Bharat, Hindustan and India: where the names come from.', qs: `
The Constitution calls our country | India, that is Bharat | Hindustan only | Jambudvipa | Indica // These are the first words of Article 1.
The name "India" comes from the river | Indus (Sindhu) | Ganga | Narmada | Kaveri // Sindhu became Hindu, then Indos, then India.
Which old name was used for the north-west by the Rig Veda? | Sapta Sindhava | Hindustan | Indica | Bharatam // It means land of the seven rivers.
? Persians could not easily say "Sindhu", so they said "____". => Hindu ; Hindus // That is where Hindustan comes from.
Who used the name "Indoi" or "Indike"? | the Greeks | the Chinese | the Mughals | the Portuguese // They took it from the Persian word.
Jambudvipa means the island of the | jamun tree | lotus | elephant | tiger // It is an old name for the region.
Whose inscriptions use the name Jambudvipa? | Ashoka's | Akbar's | Shivaji's | Harsha's // Ashoka ruled over a very large part of India.
? The name "Bharat" is linked with a people called the ____. => Bharatas ; Bharata ; the Bharatas // The Rig Veda speaks of them.
Which traveller from China wrote about India long ago? | Xuanzang | Marco Polo | Megasthenes | Vasco da Gama // He came in the 7th century to study.
Why does one country have many names? | different people named it at different times | it moved | maps were wrong | nobody knew it // Each name tells some history.` },
  'c6-society-9': { name: 'Family and Community', icon: '👨‍👩‍👧‍👦', description: 'Roles in a family, and how a community helps.', qs: `
Parents and their children living together are a | nuclear family | joint family | community | clan // A small family of two generations.
Grandparents, uncles, aunts and cousins living together are a | joint family | nuclear family | team | village // Many generations share one home.
? The smallest unit of society is the ____. => family // We first learn to share there.
A community is a group of people who | share a place, work or interest | never meet | look the same | are all related // Farmers or neighbours can form one.
Halma among the Bhils is a tradition of | working together for the village | racing | fasting | trading gold // People gather to dig, plant or store water.
Sharing household work fairly means | everyone helps | only girls help | only elders help | nobody helps // Fair work has no gender.
? "The world is one family" in Sanskrit is Vasudhaiva ____. => Kutumbakam // It comes from the Upanishads.
A housing society that keeps its lanes clean is an example of | community action | a court case | a private shop | an election // Neighbours solve it together.
Which is a duty of a child in a family? | respect and help | earn money | make laws | live alone // Small help matters.
When a flood comes, a community can help by | sharing food and shelter | locking doors | raising prices | leaving elders behind // People depend on one another.` },
  'c6-society-13': { name: 'The Value of Work', icon: '💼', description: 'Paid work, unpaid work, and adding value.', qs: `
Work done to earn money is | an economic activity | a non-economic activity | a hobby | a holiday // A tailor stitching for pay is one.
A grandmother telling stories to children is | a non-economic activity | an economic activity | a tax | a business // It has great value, but no pay.
? Money paid to a worker for a day's work is a ____. => wage ; wages // A salary is usually paid each month.
A carpenter buys wood for ₹600 and sells a chair for ₹1,000. The value added is | ₹400 | ₹600 | ₹1,600 | ₹1,000 // 1,000 − 600 = 400.
A fixed payment every month is a | salary | gift | loan | fine // Teachers and clerks get a salary.
? Payment made in goods, such as grain, is called payment in ____. => kind // Farm workers were often paid this way.
A person who gives time to help and takes no money is a | volunteer | customer | landlord | trader // Many people volunteer after a disaster.
Why is unpaid work at home important? | families depend on it | it is easy | it is taxed | nobody needs it // Cooking and care keep a family going.
Which of these is an economic activity? | driving a taxi | watering your own plants | playing with a sister | helping a neighbour // The driver earns money.
Kar seva and swachhata drives show | community service | monthly salaries | bank loans | shopping // People give their labour freely.` },

  'c6-poorvi-1': { name: 'Hard Work, Not Magic', icon: '🍌', description: 'Fable words, and joining cause and result.', qs: `
"Dew" is | tiny drops of water on leaves at dawn | melted butter | a kind of cloud | a magic drink // It forms on cool mornings.
A sage is a | wise person | lazy person | shopkeeper | soldier // People go to a sage for advice.
He worked hard on his farm, ____ he became rich. | so | but | or | although // So shows the result.
? The opposite of "lazy" is ____. (hard-working / sleepy) => hard-working ; hardworking ; hard working // Work brings results.
"To grow bananas" — "grow" here means | to cultivate | to become tall | to shout | to eat // Farmers grow crops.
The moral of many fables is told | at the end | in the title only | in a sum | by a map // It is the lesson.
Which word is an adjective? | magical | magic trick | magically | magician // Magical describes something.
He was sure ____ the potion would work. | that | than | then | what // That joins the two parts.` },
  'c6-poorvi-2': { name: 'Do Not Trust Flattery', icon: '🦊', description: 'Synonyms, rhyme and reading between the lines.', qs: `
"Flattery" is | praise that is not sincere | a flat roof | a kind of cheese | an honest report // The flatterer wants something.
A person who is too proud can be easily | fooled | fed | taught to fly | counted // Pride makes us careless.
Which word means "clever in a tricky way"? | sly | shy | dry | sky // Foxes are often called sly in stories.
? The opposite of "praise" is ____. (blame / reward) => blame // To blame is to find fault.
Which pair rhymes? | tree and free | tree and tray | fox and fix | crow and crew // They end with the same sound.
"The raven opened her beak wide." Which word is an adverb here? | wide | raven | beak | opened // It tells how she opened it.
A baby fox is called a | cub | calf | foal | chick // Also called a kit.
From this kind of story we learn to | think before believing praise | never sing | keep only cheese | avoid trees // That is the moral.` },
  'c6-poorvi-3': { name: 'Outwitting a Thief', icon: '🕵️', description: 'Direct speech, suspense words and clever plans.', qs: `
"To outwit" someone is to | be cleverer than them | run faster than them | sing to them | give them food // Out + wit (cleverness).
Which is correct? | "Who is there?" asked the wife. | "Who is there" asked the wife? | Who is there? "asked the wife." | "Who is there?" asked, the wife. // Speech marks go around the spoken words.
A thief moves quietly. He | tiptoes | stamps | gallops | shouts // He does not want to be heard.
? The past of "steal" is ____. => stole // Steal, stole, stolen.
"Clue" means | something that helps solve a puzzle | a loud noise | a kind of glue | a reward // Detectives look for clues.
They pretended to be asleep. "Pretended" means they | acted as if | really were | refused | forgot // They were awake.
The word closest to "brave" is | courageous | careful | curious | cruel // Both mean without fear.
A person who lives next door is a | neighbour | guest | servant | relative // Neighbours can help in trouble.` },
  'c6-poorvi-4': { name: 'Unlikely Friends', icon: '🐘', description: 'Prefixes, feelings and what friendship means.', qs: `
"Unlikely" means | not expected | very likely | not kind | not alike in size // Un- means not.
Which prefix makes the opposite of "happy"? | un- | dis- | im- | non- // Unhappy.
Which prefix makes the opposite of "honest"? | dis- | un- | in- | im- // Dishonest.
? A dog that has no home is a ____ dog. => stray // Stray animals live on the street.
A person who looks after an elephant is a | mahout | shepherd | jockey | driver // It is a word used in India.
"Inseparable" friends are | always together | always fighting | never seen | far apart // They cannot be separated.
The elephant stopped eating because he was | missing his friend | too full | asleep | too tall // Sadness can take away hunger.
A herd of elephants, a ____ of puppies. | litter | bunch | flock | school // Puppies born together are a litter.` },
  'c6-poorvi-5': { name: 'A Friend’s Prayer', icon: '🙏', description: 'Rhyming lines, and words for being a good friend.', qs: `
A prayer is a | request or thanks to God | list of prices | race | kind of map // It is often spoken softly.
Which word rhymes with "friend"? | mend | find | fried | fiend // Friend and mend end the same way.
"Loyal" means | faithful | noisy | wealthy | quick // A loyal friend stays.
? "Let me be a little kinder." The word "kinder" compares. The base word is ____. => kind // Kind, kinder, kindest.
A group of lines in a poem is a | stanza | chapter | scene | paragraph // Also called a verse.
"To forgive" means to | stop being angry with someone | forget your books | give a gift | fight back // It heals a friendship.
Which is a quality of a good friend? | honesty | jealousy | rudeness | laziness // Friends tell the truth kindly.
Choose the correct word: a friend ____ cares | who | which | whom's | what // Who is used for people.` },
  'c6-poorvi-6': { name: 'The Chair', icon: '🪑', description: 'Who are your real friends? Pronouns and feelings.', qs: `
Which pronoun fits? Mario sat alone. ____ felt sad. | He | Him | His | Himself // He is the subject.
"Lonely" means | sad because you are alone | very tall | early | friendly // Alone is not always lonely.
"Appearance" is how someone | looks | thinks | cooks | runs // We should not judge by it.
? The opposite of "include" is ____. (exclude / invite) => exclude // To exclude is to leave out.
Real friends like you | for who you are | only for your lunch | only when you win | for your shoes // That is true friendship.
The new boy was shy, ____ he smiled at me. | but | because | or | so that // But joins opposite ideas.
Which word is spelt correctly? | friend | freind | frend | friand // I before e here.
To "ignore" someone is to | pay no attention to them | help them | greet them | teach them // It can hurt feelings.` },
  'c6-poorvi-7': { name: 'Neem Baba', icon: '🌳', description: 'A useful tree, and words that describe.', qs: `
Neem leaves taste | bitter | sweet | salty | sour // But they are very useful.
Neem twigs were used for ages as | toothbrushes | pencils | spoons | toys // They keep teeth clean.
"Medicinal" plants are used to | treat illness | build houses | make paint only | feed trains // Neem and tulsi are examples.
? A story in which a tree speaks uses personification. The tree is treated like a ____. => person ; human // Things act like people.
Which is an adjective? | shady | shade | shadow | shades // A shady tree.
Dried neem leaves are kept with clothes to | keep insects away | add colour | make them heavy | dry them // The smell drives insects off.
This tree is ____ than that one. | older | old | oldest | more old // Use -er to compare two.
Neem is ____ evergreen tree. | an | a | the only | some // Evergreen starts with a vowel sound.` },
  'c6-poorvi-8': { name: 'What a Bird Thought', icon: '🐣', description: 'A growing view of the world, in poem words.', qs: `
A bird first lives inside | an egg | a leaf | a cloud | a cage // Then it hatches.
"Pale" blue is | light blue | dark blue | bright green | no colour // Pale means light.
To "flutter" is to | move wings quickly | sleep | swim | shout // Young birds flutter as they learn to fly.
? The past of "think" is ____. => thought // Think, thought, thought.
When the bird leaves its nest, it finds the world is | bigger than it thought | made of straw | very small | flat and grey // Growing up widens our view.
Which word rhymes with "nest"? | best | next | nose | neat // Both end in -est.
What is a nest usually made of? | straw and twigs | bricks | plastic only | glass // Birds collect them.
"At last" means | finally | never | before | again // After a long time.` },
  'c6-poorvi-9': { name: 'Spices that Heal', icon: '🌿', description: 'Letter writing, and spices in the kitchen.', qs: `
Which spice is yellow? | turmeric | pepper | clove | cardamom // Haldi gives food its yellow colour.
Which one is chewed for a toothache? | clove | sugar | salt | rice // It numbs the pain a little.
An informal letter to an aunt begins | Dear Aunt, | To the Manager, | Notice | Sir/Madam, // We write as we speak.
? "Yours ____," is a warm way to end a letter to family. (lovingly / officially) => lovingly // It shows affection.
"Remedy" means | a cure | a spice box | a meal | an illness // Ginger is a home remedy for a cough.
If a fever does not go down, we should | see a doctor | eat only spices | wait a month | hide it // Home remedies are for small problems.
Which word is a noun? | kitchen | tasty | grind | slowly // It names a place.
Grandma ____ ginger tea every winter. | makes | make | making | are making // One person: makes.` },
  'c6-poorvi-10': { name: 'Change of Heart', icon: '🏆', description: 'Winning, losing and sportsmanship.', qs: `
A "change of heart" means | feeling differently now | an operation | a new shirt | a lost game // It is an idiom.
A person who cannot accept losing is a | poor loser | referee | champion | coach // Good players shake hands.
"Victory" means | winning | playing | resting | losing // The opposite is defeat.
? The opposite of "victory" is ____. => defeat ; loss // Someone loses in every match.
We play games mainly to | enjoy and learn | fight | show off | waste time // Winning is only one part.
Which sentence shows good sportsmanship? | Well played! | You cheated! | I never lose. | Your team is bad. // It praises the other side.
He practised every day, ____ he improved. | so | but | or | yet not // Practice leads to improvement.
Which is the past of "lose"? | lost | losed | loosed | losing // Lose, lost, lost.` },
  'c6-poorvi-11': { name: 'The Winner', icon: '🌙', description: 'A poem about play, and how night always wins.', qs: `
At dusk the Sun is | setting | rising | overhead | behind the Moon // Dusk is evening.
In the poem's idea, "night wins" means | it gets dark and play stops | night runs a race | someone loses money | the Moon plays // It is a picture in words.
Giving human actions to night is | personification | a simile | a rhyme | a noun // Night cannot really win.
? The opposite of "dusk" is ____. => dawn // Dawn is early morning.
Which word rhymes with "light"? | night | late | lit | long // They end the same way.
"Reluctantly" means | not wanting to | very quickly | happily | loudly // Children go home reluctantly.
"As dark as ____" is a good simile. | coal | milk | the Sun | snow // It compares using as ... as.
We played ____ it was dark. | until | unless | because of | since // Until tells when it stopped.` },
  'c6-poorvi-12': { name: 'Yoga: A Way of Life', icon: '🧘', description: 'Facts, instructions and healthy habits.', qs: `
International Day of Yoga is on | 21 June | 14 November | 5 June | 15 August // It was first held in 2015.
The word "yoga" comes from a word that means to | join | jump | sleep | sing // It joins body and mind.
? A yoga posture is called an ____. => asana // Tadasana is the mountain pose.
Pranayama is the practice of controlled | breathing | running | eating | talking // Prana means breath or life.
Which sentence is an instruction? | Sit with your back straight. | Yoga is old. | I like yoga. | Is yoga hard? // It tells you what to do.
Yoga helps us feel | calm and flexible | angry | hungry | sleepy all day // If done regularly and gently.
Who is known for writing the Yoga Sutras? | Patanjali | Kalidasa | Chanakya | Tulsidas // They were written long ago.
"Daily" means | every day | every week | once a year | at night only // The adverb tells how often.` },
  'c6-poorvi-13': { name: 'Crafts of India', icon: '🧵', description: 'Regional crafts, and writing a notice about them.', qs: `
Which craft is Channapatna in Karnataka known for? | wooden toys | glass lamps | carpets | swords // They are painted with safe colours.
Pashmina shawls come from | Kashmir and Ladakh | Kerala | Goa | Assam // They are made from fine goat wool.
Madhubani is a style of | painting | cooking | dance | pottery // It comes from Bihar.
? Cloth printed with carved wooden blocks is ____ printed. => block // Bagru and Sanganer in Rajasthan are famous for it.
A person who makes pots is a | potter | weaver | cobbler | painter // Potters use a wheel.
A school notice about a craft fair must give the | date, time and place | price of toys | writer's diary | weather // Readers need to know when and where.
"Incredible" means | hard to believe, amazing | very old | not true at all | expensive // In- + credible.
Buying from craftspeople helps them | keep their skill alive | stop working | move away | pay fines // Skills pass from parent to child.` },
  'c6-poorvi-14': { name: 'The Kites', icon: '🪁', description: 'Similes, action words and flying high.', qs: `
Which festival is famous for kites in Gujarat? | Uttarayan (Makar Sankranti) | Holi | Onam | Diwali // The sky fills with kites in January.
"The kite danced in the sky" is an example of | personification | a question | a command | a sum // A kite cannot really dance.
"Like a bird" is a | simile | rhyme | verb | prefix // It compares using like.
? The past of "fly" is ____. => flew // Fly, flew, flown.
What do you need to fly a kite? | wind | rain | darkness | snow // Wind lifts the kite.
"Soar" means to | fly high | hurt | fall | roll // Eagles soar. Sore means painful.
Choose the correct word: The kite rose ____ and higher. | higher | high | highest | highly // Higher and higher shows it keeps going up.
Why should we avoid sharp glass-coated string? | it hurts birds and people | it is too light | it is too short | it changes colour // Cotton string is safer.` },
  'c6-poorvi-15': { name: 'Embroidering Dreams', icon: '🪡', description: 'Courage, skill and words from a true story.', qs: `
"Embroidery" is | making designs with needle and thread | baking bread | cutting wood | mixing paint // It decorates cloth.
Someone who does not give up is | determined | careless | timid | forgetful // Determination means a firm will.
"Artist" is to "art" as "scientist" is to | science | laboratory | school | paper // The person and the work.
? The noun from "able" is ____. (ability / ably) => ability // Everyone has ability.
A story about a real person's life written by someone else is a | biography | fable | poem | menu // An autobiography is written by the person.
Which word means "very good at something"? | skilled | silent | strange | simple // Skill comes from practice.
She learned embroidery ____ she faced many difficulties. | although | because of | so | or // Although shows a contrast.
The best way to speak of a person with a disability is with | respect | pity | jokes | silence // See the person and their work.` },
};
