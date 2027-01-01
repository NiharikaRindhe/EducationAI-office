# Classes 1–4: improvement plan

**Nothing here is built yet.** For PC, laptop and tablet.

These screens are already good: bright artwork, large buttons, questions read aloud and a "Play next" button. The work left is smaller than for Classes 5–7.

## Main problems

1. After a game, the only large button is "Play Again". Nothing leads to the next game.
2. The Games page is very long, and every card is the same purple.
3. The map always opens at Chapter 1, not where the child is.
4. Class 4 looks the same as Class 1.
5. Stories have one picture for all pages.

## Screen by screen

"Now" is a real screenshot. "Proposed" is a drawing, with example names and scores. The orange numbers match the notes in `side-by-side.html`.

### Home, Classes 1–2

| Now | Proposed |
|---|---|
| ![Home now](screens/now_home12.webp) | ![Home proposed](screens/new_home12.webp) |

- A larger Play button, with a speaker for children who cannot read yet.
- "My 3 steps today": play, hear a story, trace.
- Bigger pictures and fewer words.

### Home, Classes 3–4

| Now | Proposed |
|---|---|
| ![Home now](screens/now_home34.webp) | ![Home proposed](screens/new_home34.webp) |

- A calmer look with the same artwork.
- Progress in each subject, and three missions for the day.

### Games

| Now | Proposed |
|---|---|
| ![Games now](screens/now_games.webp) | ![Games proposed](screens/new_games.webp) |

- One subject at a time, with the next game first.
- Finished chapters fold into one line.
- White cards, so the pictures stand out.

### My Map

| Now | Proposed |
|---|---|
| ![Map now](screens/now_map.webp) | ![Map proposed](screens/new_map.webp) |

- The whole book on one screen, showing where the child is.
- One name everywhere. Today it is "My Map" on Home and "My Journey" on the page.

### Question, after a wrong answer

| Now | Proposed |
|---|---|
| ![Question now](screens/now_question.webp) | ![Question proposed](screens/new_question.webp) |

- Much bigger pictures, with counting numbers after the child answers.
- Words and ticks as well as colour.
- A kind reason: "Good try! Count with me."

### End of a game

| Now | Proposed |
|---|---|
| ![End now](screens/now_end.webp) | ![End proposed](screens/new_end.webp) |

- "Play next" becomes the main button.
- The score in words, and a sticker to collect.

### Story

| Now | Proposed |
|---|---|
| ![Story now](screens/now_story.webp) | ![Story proposed](screens/new_story.webp) |

- A scene on every page, and very large text.
- Each word lights up as it is read. Press a word to hear it.

### My Prizes

| Now | Proposed |
|---|---|
| ![Prizes now](screens/now_prizes.webp) | ![Prizes proposed](screens/new_prizes.webp) |

- Simple badge names: "Star Champion", not "XP Champion".
- How far to the next badge, and a sticker book.

## Accessibility

Measured on Classes 1 and 4, on a 1366×768 screen.

| Checked | Now | Target |
|---|---|---|
| Button height | All 44 px or more | Keep |
| Text size | 14 px or more, but 23 labels on My Trophies are 12 px | 16 px or more, and 24 px or more in stories |
| White text on the class colour | Contrast is 2.1 in Class 1 and 2.4 in Class 4 | 4.5 for small text |
| Games page length | 6 screens in Class 1, 8 in Class 4 | About 1 screen |
| Map length | More than 3 screens | 1 screen |
| Right or wrong | Shown mostly by colour, with a reason | Colour, tick and words |
| Screen reader | Not told if an answer is right, and progress bars have no names | Announced and named |

## Order of work

| Step | What | Size | New data to save |
|---|---|---|---|
| 1 | Play next at the end, one map name, stronger colours, larger labels, simple badge names | Small | No |
| 2 | Games page, one-screen map, bigger question pictures | Medium | No |
| 3 | Home for each age, and 3 steps a day | Medium | Yes, the day's steps |
| 4 | Stickers and sticker book | Medium | Yes, stickers won |
| 5 | Story: larger text, words that light up, press a word | Medium | No |
| 6 | Story: a scene on every page | Large, needs new artwork | No |

"Fix 3 old mistakes" also needs wrong answers to be saved. That is the same work as in the Classes 5–8 plan, so it is best built once for all classes.

## Check before launch

- Does the computer's voice sound clear on a real lab PC? Words lighting up depends on the installed voice.
- Can 3 to 5 children from each class start a game without help?
- Do Classes 3–4 like the calmer look?
