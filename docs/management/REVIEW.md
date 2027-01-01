# Super admin, school admin and teachers: test report

For PC, laptop and tablet. Written after the fixes below were made and tested.

## Where it stands

**The daily work runs correctly from super admin to student. It is ready for a trial in one school.**

| Who | What works |
|---|---|
| Super admin | Add a school and its admin, edit, switch features on and off, suspend and reopen, delete, answer tickets, look up a user, see the audit log |
| School admin | Add or import students and teachers, classes, class teachers, subject teachers, timetable, move, deactivate, leave and return, yearly rollover, tickets |
| Teacher | See own classes only, open sign-in for Classes 1–4, live class and register, exams from draft to result, AI questions, own chemistry questions, tickets |
| Student | Gets everything the teacher sends, and nothing from other classes |

## Faults found and fixed

### Serious

| No. | Where | Fault | Fix |
|---|---|---|---|
| 144 | Yearly rollover | On 1 April every class, teacher mapping, timetable and Class 1–4 sign-in disappeared until the rollover was run | The school stays in its year until the rollover is run |
| 145 | Yearly rollover | A rollover run after 1 April went to the wrong year and lost the teacher mappings | It goes to the right year and keeps them |
| 146 | Yearly rollover | Running it with no students used up the year's only rollover | It is refused, and can be run later |
| 148 | Security | Taking away a teacher's last class let them see every section of that year group | They see nobody |
| 149 | Security | A teacher could mark any student present, even from another school | Only students in that class |
| 150 | Security | A teacher could start a live class or announce to a class they don't teach | Refused, as it already was for exams |
| 151 | Classes 1–4 sign-in | Only the class teacher could open it. With no class teacher set, children could not sign in | Any teacher of that class can |
| 158 | AI questions | Making 4 questions failed after 2 minutes | It takes about 8 seconds |
| 56 | Timetable | A teacher could be booked in two classes at overlapping times | Refused, with the class and time shown |

### Other

| No. | Where | Fault | Fix |
|---|---|---|---|
| 147 | Class sizes | Students who had left were still counted | Left out |
| 152 | Move students | Moving to a new section did not create it, so it had no teacher or timetable | It is created |
| 153 | Import | Headings such as "Class" or "Roll No." were refused, as were "VI" and "6-A" | All are read |
| 154 | Import | Errors said "Expected number, received nan" | Each row is listed with a plain reason |
| 155 | Students and teachers | Error messages appeared behind the open window | They show inside it |
| 156 | New accounts | The password was only in a printed slip or a file | It also shows on screen for up to 3 people |
| 157 | Teacher dashboard | An unmarked exam counted as 0% | Only marked exams count |
| 159 | Tablet and laptop | Create Exam was too wide, and buttons were cut off in Teachers and Audit Log | They fit |
| 160 | Add student | It failed for a class with no section, and new sections did not appear in the list | Section A is made, and the list updates |
| 161 | All staff pages | Text as small as 8 px, and 60 timetable buttons with no name for screen readers | At least 11 px, and named |
| 143 | Chemistry lab | The AI took about 20 seconds | About 3 seconds. Which metal displaces which is now looked up, not guessed |

## What was tested

- 30 staff pages at three screen sizes.
- A new school taken through 80 steps, from being added to being deleted.
- On the real screens: a school is added, its admin adds a teacher and children and builds the timetable, the teacher opens sign-in, a Class 1 child signs in with a PIN, and an exam reaches a Class 6 student.
- A full year change, including running it after 1 April.
- Each role was tried on the others' pages, and another school's admin was tried. All were refused.
- 313 automatic tests pass. 13 are new and cover these faults.

**Not tested:** uploading a real textbook, real email delivery, and hundreds of staff working at once.

## Still open

| No. | What | What it needs |
|---|---|---|
| 162 | Teachers have no profile page, so they can't change their own password | You removed it earlier. I suggest bringing back only "Change password" |
| 163 | No way to put in a substitute when a teacher is absent. The admin can map another teacher to the class as a workaround | You said you would decide later |
| 164 | Labs, lab in-charges, reports, assigned tasks and the question bank are switched off. Announcements have no screen | You decide which to bring back |
| 165 | The audit log does not record adding or importing people, moving students, or changing a teacher's classes | A small addition |
| 166 | The AI account refused a request when 14 came at the same moment. A full class using AI together would see "please try again" | A bigger AI plan, or more than one key |

## Before 1 April

1. Put these fixes on your real server.
2. Make a backup.
3. Run **Academic Year Rollover** when your new session starts. Nothing breaks if you run it late.
