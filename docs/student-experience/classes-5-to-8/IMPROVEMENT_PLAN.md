# Classes 5–7: improvement plan

**Nothing here is built yet.** For PC, laptop and tablet. Class 8 uses the same screens, so it would change too.

These screens work and look clean, but they feel like an office tool. A student of 10 to 13 doesn't want a babyish look, but does want progress, a clear next step and some challenge.

## Main problems

1. "Start learning" only opens a long list. The student must find the next chapter alone.
2. There is no map. Classes 1–4 have one.
3. Most text is 12 to 14 px.
4. Wrong answers are shown once and then lost.
5. Questions have no pictures.

## Screen by screen

"Now" is a real screenshot. "Proposed" is a drawing, with example names and scores. The orange numbers match the notes in `side-by-side.html`.

### Home

| Now | Proposed |
|---|---|
| ![Home now](screens/now_home.webp) | ![Home proposed](screens/new_home.webp) |

- "Continue" opens the next chapter directly.
- Today's goals, mistakes to practise, and progress in each subject.
- Simpler menu names, and one Log out button instead of two.

### Learning Map

There is no such screen today.

![Map proposed](screens/new_map.webp)

- One map for each subject, in textbook order.
- "You are here" marks the next chapter.
- "Show as list" for students who prefer it or use a screen reader.

### Chapter list

| Now | Proposed |
|---|---|
| ![List now](screens/now_list.webp) | ![List proposed](screens/new_list.webp) |

- Finished chapters fold into one line.
- The next chapter stands out.

### Question

| Now | Proposed |
|---|---|
| ![Question now](screens/now_question.webp) | ![Question proposed](screens/new_question.webp) |

- Bigger text, pictures where they help, and Read aloud.
- A picture that gives the answer away appears only after answering.
- "Why?" also explains the wrong choice.

### End of an activity

| Now | Proposed |
|---|---|
| ![End now](screens/now_end.webp) | ![End proposed](screens/new_end.webp) |

- XP earned, and the student's own best score.
- Fix my mistakes, or go to the next chapter.

### Reading settings

There is no such screen today.

![Settings proposed](screens/new_access.webp)

- Text size, strong colours, read aloud and less movement.
- The choice follows the student to any PC.

## By age

| Class | Needs |
|---|---|
| 5 | Larger text, more pictures, hints and short goals |
| 6 and 7 | Harder questions, streak goals and beating their own best score |

## Accessibility

Measured on Class 6, on a 1366×768 screen.

| Checked | Now | Target |
|---|---|---|
| Text size | Mostly 12 to 14 px | 16 px for reading, 14 px at least |
| Selected menu item | Contrast is 2.7 | 4.5 |
| Button height | Many are under 40 px | 44 px or more |
| Reading help | None | Read aloud on questions |
| Screen reader | Not told if an answer is right | Announced |
| Keyboard | 12 Tab presses to reach the page | A "Skip to content" link |

## Order of work

| Step | What | Size | New data to save |
|---|---|---|---|
| 1 | Text size, colours, buttons, simple names, one Log out, skip link | Small | No |
| 2 | Home with Continue, Learning Map, chapter list, Next chapter | Medium | No |
| 3 | Reading settings and Read aloud | Medium | Yes, each student's choice |
| 4 | Practise my mistakes, daily goals, links to badges | Medium | Yes, wrong answers and goals |
| 5 | Pictures, and new question types: match, put in order, label | Large, one subject at a time | No |

## Check before launch

- Can 3 to 5 students from each class find their next chapter without help?
- Has a subject teacher checked each picture and each "Why?"
