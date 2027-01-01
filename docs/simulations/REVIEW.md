# Chapter simulations, Classes 5–10

Brought in from [TeamAI-work/education-ai-simulations](https://github.com/TeamAI-work/education-ai-simulations).
Everything is in one folder: `src/simulations`.

## What students and teachers get

| Class | Maths chapters | Science chapters | Simulations |
|---|---|---|---|
| 5 | 15 | None, because Class 5 has no Science book | 86 |
| 6 | 10 | 12 | 115 |
| 7 | 15 | 12 | 651 |
| 8 | 14 | 13 | 385 |
| 9 | 8 | 13 | 324 |
| 10 | 14 | 12 of 13 | 396 |
| **Total** | **76** | **62** | **1,957** |

- **Students** have a new menu item, **Simulations**, for their own class. They can search, or open a chapter.
- **Classes 5–8** also have a Simulations button on each Maths and Science chapter in Activities.
- **Teachers** can open any class, for planning or to show on the board.
- A school without the Virtual Labs feature does not see them.
- A chapter downloads only when it is opened, so the app does not start slower.

## Faults found and fixed

| No. | Where | Fault | Fix |
|---|---|---|---|
| 167 | Class 10 Maths, Circles | Two simulations crashed on opening, and a third when "Rhombus" was pressed | They work |
| 168 | Class 7 and 10 Science | In nine drawings, a moving part jumped out of place. Sperm cells left the picture, and a candle's flame sat at its foot | In the right place |
| 169 | Class 9 Maths, Probability | 13 simulations showed "P = [object Object]" | They show the fraction |
| 170 | Class 9 Science, Motion | "undefined m/s" before the start | It shows "—" |
| 171 | Class 9 Science, Cell | The onion cell had chloroplasts. An onion bulb has none | Removed |
| 172 | Class 10 Science, Light | Ray names were hidden behind boxes, and the seven colour names were printed on top of each other | They can be read |
| 173 | Class 10 Science, Human Eye | A ray's arrow was missing, and programmer's words ("Zero NaN") were on the screen | Fixed |
| 174 | Class 9 Science notebooks | Notes were kept for the computer, not the student, so the next child could read them | Each account has its own |
| 176 | Biology lab | Long labels were cut off at the edge | They fit |

## What was tested

- All 1,957 simulations were opened on a laptop screen and again on a tablet screen. In each one, the sliders were moved to both ends and the buttons were pressed.
- Words hidden or overlapping were looked for in all of them.
- The first simulation of every chapter was looked at by eye.
- A student can't open another class's simulations, even by typing the address.

**Not tested:** the science and maths in every simulation. A few were checked by hand and were right apart from no. 171.
Ask a subject teacher to go through each chapter before it is used in class.

## Still open

| No. | What | What it needs |
|---|---|---|
| 10 | The Biology lab's 33 pictures were missing. They are in the simulations repository, and were tested on a local copy | Upload them to your server once (see below) |
| 177 | Class 10 Science, chapter 13 (Our Environment) has no simulations | They have to be made |
| 178 | In about 30 simulations a small label touches another | Small drawing changes |
| 179 | Using a simulation earns no stars, and the teacher can't see who used it | You decide if you want this |
| 180 | Notebooks stay on one computer | Save them on the server, if students change computers |
| 181 | Most of the 152 photos and pictures do not say where they came from | Ask the team that made them that you are allowed to use each one |

## Putting the Biology pictures on your server

They are too big for the code, so they are uploaded once. From `api/`, with the real server's settings in `.env`:

```bash
npm run assets:upload-lab -- --source "<the simulations repository>/public" --only "Biology,class 6,Class 7,Class 8"
```

It adds 51 files and changes none that are already there.
