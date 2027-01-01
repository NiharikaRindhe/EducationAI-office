# EduAI Classes 9–10: test report and improvement plan

For CBSE Classes 9 and 10, on PC, laptop and tablet. Written after the fixes below were made and tested.

## Where it stands

**What is there now works, but these classes are not ready to launch. They have no chapters and no practice activities.** Classes 1–8 have both.

| Part | Status |
|---|---|
| Exams | Ready. Taking, marking and releasing results all work |
| Science labs | Ready, except the biology pictures |
| Chapters and practice | **Missing** for every subject |
| Past papers | **Almost empty.** Two questions for each class, with no answers |
| AI Doubt Tutor and PDF Simulator | Empty until the school's books are uploaded |

## Faults found and fixed

### Science labs

| No. | Where | Fault | Fix |
|---|---|---|---|
| 111 | Light lab | Concave and convex mirrors were drawn the wrong way round | Drawn correctly |
| 112 | Light lab | The refracted ray bent to the wrong side of the normal | It crosses the normal |
| 113 | Light lab | Mirrors used the lens formula | Mirrors use 1/f = 1/v + 1/u and m = −v/u |
| 114 | Light lab | An object could not be placed inside the focus, so a magnifying glass could not be shown | Allowed |
| 115 | Light lab | The protractor measured from the surface, not from the normal | 0° is on the normal |
| 116 | Light lab | In the eye, a correcting lens tilted every ray the same way, and the focus stopped short of the retina | Rays spread or come together, and meet on the retina |
| 117 | Light lab | Distances were in pixels | Centimetres |
| 118 | Circuit lab | Two cells in series showed double the current and the wrong resistance | Correct for series, parallel and opposing cells |
| 119 | Circuit lab | 9 V across 15 Ω showed 0.590 A | 0.600 A |
| 120 | Sound lab | A wavelength read from the graph was wrong, up to 4 times in iron | The graph scale is correct |
| 121 | Sound lab | Air touching a rigid wall was moving | It stays still, as it should |
| 122 | Motion lab | The ball landed at 40.5 m when the formula gives 40.77 m | They match |
| 123 | Friction lab | A block at rest showed 117 J of kinetic energy | 0 J |
| 124 | Chemistry lab | Question 1 marked the right answer, O₂, as wrong | Corrected |
| 125 | Chemistry lab | 8 of 23 questions could not be finished, because the chemicals could not be made | All 23 can be finished |
| 126 | Chemistry lab | Two pieces of code were missing, so some AI results would have crashed the lab | Added |
| 127 | Chemistry lab | Making a known chemical waited for the AI | It is ready at once |
| 128 | Chemistry lab | The score went up each time the same question was answered | Once for each question |
| 129 | Chemistry lab | Three hints were wrong or misleading. One said sulfur dioxide smells of rotten eggs | Corrected |
| 130 | Biology lab | Bilirubin was called a bile salt, and the right renal vein came from the left kidney | Corrected |
| 131 | Biology lab | Tissues, neuron and brain were under the wrong chapters | Moved to Tissues, and Control and Coordination |
| 132 | All labs, tablet | Panels covered each other, numbers overlapped, and the element list was hidden | The labs now fit a tablet both ways |
| 133 | Physics labs, tablet | Dragging with a finger did nothing | It works |

### Exams and pages

| No. | Where | Fault | Fix |
|---|---|---|---|
| 134 | Exam marking | The server accepted 99 marks for a 2-mark answer, and gave the XP | Limited to the question's marks |
| 135 | Exam marking | **Security:** a teacher could change marks in another teacher's exam | Refused |
| 136 | Exam questions | The server accepted a question with no right answer, which marks every student wrong | Refused, with a clear message |
| 137 | Past papers | It promised marking schemes that do not exist, and questions opened to nothing | It says when there is no model answer |
| 138 | Student pages and labs | Very small text | At least 12 px on pages and 11 px in the labs. The periodic table is not changed |

## What was tested

- Every page for both classes, at five screen sizes.
- All 23 chemistry questions, solved in a real browser.
- Motion, friction, sound, light and circuit results, compared with the textbook formulas.
- All 118 elements: every electron arrangement, and the atomic mass of 28 common elements.
- The notes for all 17 biology topics were read.
- A full Class 10 exam: made by a teacher, taken with a refresh in the middle, marked, released, and 5/5 seen by the student.
- The AI in the chemistry Free Lab gave a correct answer, but took about 20 seconds. AI marking of a written exam answer also worked.
- 300 automatic tests pass. 36 of them are new and cover the faults above.

**Not tested:** the AI Doubt Tutor with real books, the PDF Simulator, the biology quiz (it needs the pictures), and questions that teachers build for the chemistry lab.

## Still open

| No. | What | What it needs |
|---|---|---|
| 139 | No chapters or practice activities | Build them, as in Classes 5–8 |
| 140 | Only two past-paper questions for each class, with no answers. I could not check that they are real CBSE questions | Real papers with marking schemes |
| 141 | After an exam, students see only the total. They can't see which answers were wrong, or the teacher's note | A results page |
| 142 | The Motion and Friction labs teach projectiles and friction on a slope, which go beyond the usual Class 9 level | A teacher to decide. Simple speed and time graphs would fit better |
| 143 | The AI takes about 20 seconds in the chemistry lab | A faster AI model |
| 10 | Biology pictures are missing | Your `Virtual-LAB-master` picture folder |

## Which books to follow

| Class | This session, 2026–27 | Next session, 2027–28 |
|---|---|---|
| 9 | **New books:** Ganita Manjari (Maths), Exploration (Science), Understanding Society (Social Science), Kaveri (English) | The same |
| 10 | The existing books | Revised Science and Maths books are expected |

So Class 10 Science and Maths questions written now may need changes next year. Class 9 is safe to build first.

## What to build, in order

| Step | What | Size |
|---|---|---|
| 1 | Chapters and practice for Class 9, from the new books | Large |
| 2 | Chapters and practice for Class 10. Start with Social Science and English | Large |
| 3 | A results page that shows each answer, the right answer and the teacher's note | Medium |
| 4 | Board-style practice: assertion and reason, case study, and 2, 3 and 5-mark answers with marking schemes | Large |
| 5 | Real past papers with answers | You supply the papers |
| 6 | Speed and time graphs in the Motion lab | Medium |

## Sources

NCERT's own website was not checked, so confirm the book list with your school.

- Class 9 books: [Educart](https://www.educart.co/news/ncert-releases-new-class-9-textbooks-for-2026-27-session), [Physics Wallah](https://www.pw.live/school-prep/exams/ncert-released-new-class-9-textbooks-for-2026-27)
- Class 10 books: [Shiksha](https://www.shiksha.com/news/boards-cbse-board-exam-2027-ncert-class-10-science-textbook-to-bring-back-periodic-table-evolution-chapters-blogId-250736), [Deccan Herald](https://www.deccanherald.com/education/from-evolution-to-periodic-table-ncert-brings-back-dropped-topics-in-class-10-science-math-textbooks-4272259)
