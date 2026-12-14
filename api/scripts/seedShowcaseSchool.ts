/**
 * Builds a fully populated, realistic school for product screenshots:
 * Greenfield International School (GIS-PUNE) — a principal/school admin,
 * 13 teachers, 122 students across classes 1-10, teaching assignments,
 * class teachers, a weekly timetable, labs, exams with graded results,
 * tasks, XP/streaks, badges, game progress and login history.
 *
 * Accounts are created through the same service functions the portals use
 * (createSchool / importTeachers / importStudents), so login IDs, avatars,
 * entitlements and profiles are exactly what a real onboarding produces.
 *
 * LOCAL DEV ONLY. Every staff member and every class 5-10 student gets the
 * shared password below; classes 1-4 use a 4-digit PIN. A credentials CSV is
 * written next to this script's working directory.
 *
 * Usage: npm run seed:showcase-school
 */
import 'dotenv/config';
import { writeFileSync } from 'node:fs';
import bcrypt from 'bcryptjs';
import { supabaseAdmin as db } from '../src/lib/supabase.js';
import { currentAcademicYear } from '../src/lib/academicYear.js';
import { createSchool } from '../src/services/superAdmin.service.js';
import { importStudents, importTeachers } from '../src/services/schoolAdmin.service.js';

const SCHOOL_CODE = 'GIS-PUNE';
const PASSWORD = 'Greenfield@2026';
const ADMIN = { fullName: 'Meera Iyer', email: 'meera.iyer@greenfieldschool.in' };

// ─── deterministic randomness, so reruns on a fresh DB look the same ───
let seed = 20260601;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const randInt = (a: number, b: number) => a + Math.floor(rand() * (b - a + 1));
const pick = <T>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)]!;
const daysAgo = (d: number, h = 10, m = 0) => {
  const t = new Date();
  t.setDate(t.getDate() - d);
  t.setHours(h, m, 0, 0);
  return t;
};
const iso = (d: Date) => d.toISOString();
const dateOnly = (d: Date) => d.toISOString().slice(0, 10);

// ─── sections and roster sizes ───
const SECTIONS: { classNum: number; section: string; size: number }[] = [
  { classNum: 1, section: 'A', size: 8 },
  { classNum: 2, section: 'A', size: 8 },
  { classNum: 3, section: 'A', size: 12 },
  { classNum: 3, section: 'B', size: 10 },
  { classNum: 4, section: 'A', size: 8 },
  { classNum: 5, section: 'A', size: 8 },
  { classNum: 6, section: 'A', size: 8 },
  { classNum: 7, section: 'A', size: 12 },
  { classNum: 7, section: 'B', size: 10 },
  { classNum: 8, section: 'A', size: 8 },
  { classNum: 9, section: 'A', size: 8 },
  { classNum: 10, section: 'A', size: 12 },
  { classNum: 10, section: 'B', size: 10 },
];

const SUBJECTS: Record<number, string[]> = {
  1: ['English', 'Mathematics'],
  2: ['English', 'Mathematics'],
  3: ['English', 'Mathematics', 'World Around Us'],
  4: ['English', 'Mathematics', 'World Around Us'],
  5: ['English', 'Mathematics', 'World Around Us'],
  6: ['English', 'Mathematics', 'Science', 'Social Science'],
  7: ['English', 'Mathematics', 'Science', 'Social Science'],
  8: ['English', 'Mathematics', 'Science', 'Social Science'],
  9: ['English', 'ICT', 'Mathematics', 'Science', 'Social Science'],
  10: ['English', 'Mathematics', 'Science', 'Social Science'],
};

// ─── staff ───
const TEACHERS = [
  { key: 'anita', full_name: 'Anita Deshpande', employee_id: 'GIS-101', specialization: 'Mathematics', classes: [7, 8, 9, 10], designation: 'Head of Mathematics' },
  { key: 'rajesh', full_name: 'Rajesh Kulkarni', employee_id: 'GIS-102', specialization: 'Physics', classes: [7, 8], designation: 'Senior Teacher' },
  { key: 'arjun', full_name: 'Arjun Patil', employee_id: 'GIS-103', specialization: 'Chemistry', classes: [9, 10], designation: 'Senior Teacher' },
  { key: 'sneha', full_name: 'Sneha Joshi', employee_id: 'GIS-104', specialization: 'English', classes: [6, 7, 8, 9, 10], designation: 'Head of Languages' },
  { key: 'vikram', full_name: 'Vikram Nair', employee_id: 'GIS-105', specialization: 'History & Civics', classes: [6, 7, 8], designation: 'Teacher' },
  { key: 'deepak', full_name: 'Deepak Chauhan', employee_id: 'GIS-106', specialization: 'Geography', classes: [9, 10], designation: 'Teacher' },
  { key: 'priya', full_name: 'Priya Menon', employee_id: 'GIS-107', specialization: 'Primary Education', classes: [3], designation: 'Primary Coordinator' },
  { key: 'kavita', full_name: 'Kavita Rao', employee_id: 'GIS-108', specialization: 'Mathematics', classes: [1, 2, 4, 6], designation: 'Teacher' },
  { key: 'neha', full_name: 'Neha Bhatt', employee_id: 'GIS-109', specialization: 'Environmental Studies', classes: [3, 4, 5], designation: 'Teacher' },
  { key: 'farah', full_name: 'Farah Shaikh', employee_id: 'GIS-110', specialization: 'English', classes: [1, 2, 3], designation: 'Teacher' },
  { key: 'ritu', full_name: 'Ritu Sharma', employee_id: 'GIS-111', specialization: 'English', classes: [4, 5], designation: 'Teacher' },
  { key: 'sandeep', full_name: 'Sandeep Gupta', employee_id: 'GIS-112', specialization: 'Computer Science', classes: [5, 9], designation: 'Teacher' },
  { key: 'manoj', full_name: 'Manoj Verma', employee_id: 'GIS-113', specialization: 'Biology', classes: [6], designation: 'Teacher' },
] as const;
type TeacherKey = (typeof TEACHERS)[number]['key'];

function teacherFor(classNum: number, section: string, subject: string): TeacherKey {
  if (subject === 'English') return classNum <= 3 ? 'farah' : classNum <= 5 ? 'ritu' : 'sneha';
  if (subject === 'Mathematics') {
    if (classNum === 3) return 'priya';
    if (classNum === 5) return 'sandeep';
    return classNum <= 6 ? 'kavita' : 'anita';
  }
  if (subject === 'World Around Us') return classNum === 3 && section === 'A' ? 'priya' : 'neha';
  if (subject === 'Science') return classNum === 6 ? 'manoj' : classNum <= 8 ? 'rajesh' : 'arjun';
  if (subject === 'Social Science') return classNum <= 8 ? 'vikram' : 'deepak';
  return 'sandeep'; // ICT
}

const CLASS_TEACHER: Record<string, TeacherKey> = {
  '1A': 'farah', '2A': 'kavita', '3A': 'priya', '3B': 'neha', '4A': 'ritu', '5A': 'sandeep',
  '6A': 'manoj', '7A': 'rajesh', '7B': 'vikram', '8A': 'sneha', '9A': 'arjun', '10A': 'anita', '10B': 'deepak',
};

// ─── student names ───
const FIRST = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan',
  'Shaurya', 'Atharv', 'Kabir', 'Rudra', 'Dhruv', 'Aryan', 'Advik', 'Pranav', 'Yash', 'Om',
  'Rohan', 'Siddharth', 'Nikhil', 'Harsh', 'Kunal', 'Tanmay', 'Parth', 'Neel', 'Dev', 'Rehaan',
  'Aanya', 'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Myra', 'Anika', 'Navya', 'Kiara',
  'Ira', 'Riya', 'Sara', 'Avni', 'Tara', 'Mahi', 'Prisha', 'Siya', 'Kavya', 'Isha',
  'Shreya', 'Tanvi', 'Sneha', 'Mira', 'Zoya', 'Aditi', 'Nandini', 'Pooja', 'Gauri', 'Anvi',
];
const LAST = [
  'Sharma', 'Patil', 'Kulkarni', 'Deshmukh', 'Joshi', 'Iyer', 'Nair', 'Reddy', 'Menon', 'Gupta',
  'Mehta', 'Shah', 'Pawar', 'Jadhav', 'Chavan', 'Bose', 'Banerjee', 'Das', 'Khan', 'Sheikh',
  'Fernandes', "D'Souza", 'Pillai', 'Rao', 'Singh', 'Verma', 'Agarwal', 'Bhosale', 'Gokhale', 'Apte',
  'Kapoor', 'Malhotra', 'Saxena', 'Mishra', 'Tiwari', 'Pandey', 'Kamat', 'Naik', 'Hegde', 'Shetty',
];

const EXAMS = [
  {
    by: 'anita', classNum: 7, subject: 'Mathematics', title: 'Unit Test 1 — Integers', ago: 21, released: true,
    qs: [
      ['What is (−8) + 5?', ['−3', '3', '−13', '13'], 0],
      ['Which is the additive inverse of −12?', ['12', '−12', '0', '1/12'], 0],
      ['(−6) × (−4) equals', ['24', '−24', '10', '−10'], 0],
      ['The value of (−36) ÷ 9 is', ['−4', '4', '−27', '27'], 0],
      ['Which statement is true?', ['−7 > −3', '−3 > −7', '−7 = −3', '0 < −1'], 1],
      ['A temperature of −2 °C falls by 5 °C. The new temperature is', ['−7 °C', '3 °C', '−3 °C', '7 °C'], 0],
    ],
  },
  {
    by: 'anita', classNum: 7, subject: 'Mathematics', title: 'Fractions & Decimals — Quiz', ago: 9, released: true,
    qs: [
      ['2/3 × 3/4 =', ['1/2', '5/7', '6/7', '2/4'], 0],
      ['0.25 × 0.4 =', ['0.1', '1.0', '0.01', '0.65'], 0],
      ['Which fraction is the largest?', ['3/5', '2/3', '1/2', '4/9'], 1],
      ['7.5 ÷ 0.5 =', ['15', '1.5', '3.75', '0.15'], 0],
      ['The reciprocal of 5/8 is', ['8/5', '5/8', '−5/8', '1/8'], 0],
      ['3½ written as an improper fraction is', ['7/2', '5/2', '3/2', '6/2'], 0],
    ],
  },
  {
    by: 'anita', classNum: 7, subject: 'Mathematics', title: 'Simple Equations — Chapter Test', ago: -1, released: false, draft: true,
    qs: [
      ['Solve: x + 7 = 15', ['8', '22', '7', '−8'], 0],
      ['Solve: 3y = 27', ['9', '24', '30', '81'], 0],
      ['If 2m − 5 = 9, then m =', ['7', '2', '14', '−7'], 0],
    ],
  },
  {
    by: 'anita', classNum: 10, subject: 'Mathematics', title: 'Unit Test 1 — Real Numbers', ago: 18, released: true,
    qs: [
      ['The HCF of 96 and 404 is', ['4', '8', '12', '16'], 0],
      ['Which of these is irrational?', ['√2', '0.25', '7/3', '√16'], 0],
      ['The LCM of 6 and 20 is', ['60', '120', '30', '2'], 0],
      ['The decimal expansion of 13/3125 is', ['Terminating', 'Non-terminating repeating', 'Non-terminating non-repeating', 'None of these'], 0],
      ['If HCF(a, b) = 9 and a × b = 1620, LCM(a, b) is', ['180', '162', '90', '1611'], 0],
      ['The prime factorisation of 140 is', ['2² × 5 × 7', '2 × 5 × 7', '2³ × 5 × 7', '2² × 35'], 0],
    ],
  },
  {
    by: 'anita', classNum: 10, subject: 'Mathematics', title: 'Polynomials — Practice Test', ago: 6, released: true,
    qs: [
      ['The zeroes of x² − 5x + 6 are', ['2 and 3', '−2 and −3', '1 and 6', '−1 and 6'], 0],
      ['A quadratic polynomial has at most how many zeroes?', ['2', '1', '3', '0'], 0],
      ['If α and β are zeroes of x² − 7x + 10, α + β =', ['7', '−7', '10', '−10'], 0],
      ['The degree of 4x³ − 2x + 1 is', ['3', '2', '1', '4'], 0],
      ['A polynomial with zeroes 4 and −1 is', ['x² − 3x − 4', 'x² + 3x − 4', 'x² − 4x − 1', 'x² + 4x + 1'], 0],
      ['The product of zeroes of 2x² − 8x + 6 is', ['3', '4', '−3', '6'], 0],
    ],
  },
  {
    by: 'anita', classNum: 10, subject: 'Mathematics', title: 'Mid-Term Examination — Quadratic Equations', ago: -3, released: false, upcoming: true,
    qs: [
      ['The roots of x² − 9 = 0 are', ['±3', '3 only', '9', '±9'], 0],
      ['The discriminant of 2x² − 4x + 3 is', ['−8', '8', '16', '−16'], 0],
      ['Which equation has real and equal roots?', ['x² − 4x + 4 = 0', 'x² + 1 = 0', 'x² − 5x + 6 = 0', 'x² − 2 = 0'], 0],
      ['The sum of the roots of x² + 6x + 8 = 0 is', ['−6', '6', '8', '−8'], 0],
    ],
  },
  {
    by: 'rajesh', classNum: 7, subject: 'Science', title: 'Motion & Time — Unit Test', ago: 12, released: true,
    qs: [
      ['The SI unit of speed is', ['m/s', 'km', 's', 'm/s²'], 0],
      ['A car covers 120 km in 2 hours. Its average speed is', ['60 km/h', '240 km/h', '120 km/h', '30 km/h'], 0],
      ['The motion of a pendulum is', ['Oscillatory', 'Linear', 'Circular', 'Random'], 0],
      ['Time taken for one complete oscillation is called', ['Time period', 'Frequency', 'Amplitude', 'Speed'], 0],
      ['A distance–time graph that is a straight line shows', ['Uniform motion', 'Non-uniform motion', 'Rest only', 'Acceleration'], 0],
      ['Which device measures time most accurately?', ['Quartz clock', 'Sundial', 'Sand clock', 'Water clock'], 0],
    ],
  },
  {
    by: 'arjun', classNum: 10, subject: 'Science', title: 'Chemical Reactions & Equations — Unit Test', ago: 14, released: true,
    qs: [
      ['Burning of magnesium ribbon in air forms', ['Magnesium oxide', 'Magnesium hydroxide', 'Magnesium carbonate', 'Magnesium nitrate'], 0],
      ['Fe + CuSO₄ → FeSO₄ + Cu is an example of', ['Displacement reaction', 'Combination reaction', 'Decomposition reaction', 'Double displacement'], 0],
      ['Rancidity can be prevented by', ['Adding antioxidants', 'Adding water', 'Exposing to air', 'Heating'], 0],
      ['The reaction 2H₂O → 2H₂ + O₂ is', ['Decomposition', 'Combination', 'Displacement', 'Neutralisation'], 0],
      ['Which gas is evolved when zinc reacts with dilute HCl?', ['Hydrogen', 'Oxygen', 'Chlorine', 'Carbon dioxide'], 0],
      ['A balanced equation obeys the law of', ['Conservation of mass', 'Definite proportions', 'Multiple proportions', 'Gravitation'], 0],
    ],
  },
] as const;

/**
 * Conflict-free weekly timetable. The DB rejects a teacher, a section or a lab
 * being booked twice in the same period, so slots are filled greedily: for
 * each period, each section takes the first subject (in a rotating order)
 * whose teacher is still free; labs are attached only when free too.
 */
async function buildTimetable(
  schoolId: string,
  year: string,
  sectionId: (c: number, s: string) => string,
  teacherId: Record<string, string>,
) {
  const { data: labRows } = await db.from('labs').select('id, name').eq('school_id', schoolId);
  const labId = (n: string) => labRows!.find((l) => l.name === n)!.id as string;
  const PERIODS = [['08:00', '08:40'], ['08:40', '09:20'], ['09:20', '10:00'], ['10:20', '11:00'], ['11:00', '11:40'], ['11:40', '12:20']] as const;
  const busy = new Set<string>();
  const slots: Record<string, unknown>[] = [];
  for (let day = 1; day <= 6; day++) {
    const periods = day === 6 ? 4 : 6;
    for (let p = 1; p <= periods; p++) {
      for (const s of SECTIONS) {
        const subs = SUBJECTS[s.classNum]!;
        let subject = subs[(day + p + s.classNum) % subs.length]!;
        let teacher: string | null = null;
        for (let k = 0; k < subs.length; k++) {
          const cand = subs[(day + p + s.classNum + k) % subs.length]!;
          const t = teacherId[teacherFor(s.classNum, s.section, cand)]!;
          if (!busy.has(`t:${t}:${day}:${p}`)) { subject = cand; teacher = t; break; }
        }
        if (teacher) busy.add(`t:${teacher}:${day}:${p}`);

        let lab: string | null = null;
        const wantLab =
          subject === 'Science' && p >= 5 && day % 2 === 0 ? (s.classNum >= 9 ? 'Chemistry Lab' : 'Physics Lab')
          : subject === 'ICT' && p >= 4 ? 'Computer Lab'
          : subject === 'Mathematics' && s.classNum >= 9 && p >= 5 && day % 2 === 1 ? 'Computer Lab'
          : null;
        if (wantLab && !busy.has(`l:${wantLab}:${day}:${p}`)) { lab = labId(wantLab); busy.add(`l:${wantLab}:${day}:${p}`); }

        slots.push({
          school_id: schoolId, academic_year: year, class_section_id: sectionId(s.classNum, s.section), day_of_week: day, period_no: p,
          starts_at: PERIODS[p - 1]![0], ends_at: PERIODS[p - 1]![1], subject, teacher_id: teacher, lab_id: lab,
        });
      }
    }
  }
  const { error } = await db.from('timetable_slots').insert(slots);
  if (error) throw new Error(`timetable: ${error.message}`);
  console.log(`Timetable slots: ${slots.length} (${slots.filter((x) => x.lab_id).length} in labs)`);
}

/** --timetable-only: rebuild just the timetable for an already-seeded school. */
async function rebuildTimetableOnly() {
  const year = currentAcademicYear();
  const { data: school } = await db.from('schools').select('id').eq('code', SCHOOL_CODE).single();
  const schoolId = school!.id as string;
  const { data: sectionRows } = await db.from('class_sections').select('id, class_num, section_label').eq('school_id', schoolId);
  const sectionId = (c: number, s: string) => sectionRows!.find((r) => r.class_num === c && r.section_label === s)!.id as string;
  const { data: staff } = await db.from('user_profiles').select('id, full_name').eq('school_id', schoolId).eq('role', 'teacher');
  const teacherId: Record<string, string> = {};
  for (const t of TEACHERS) teacherId[t.key] = staff!.find((x) => x.full_name === t.full_name)!.id as string;
  await db.from('timetable_slots').delete().eq('school_id', schoolId);
  await buildTimetable(schoolId, year, sectionId, teacherId);
}

async function main() {
  if (process.argv.includes('--timetable-only')) return rebuildTimetableOnly();
  const year = currentAcademicYear();

  // ─── 0. guard ───
  const { data: existing } = await db.from('schools').select('id').eq('code', SCHOOL_CODE).maybeSingle();
  if (existing) throw new Error(`School ${SCHOOL_CODE} already exists — nothing to do.`);

  const { data: superAdmin } = await db.from('user_profiles').select('id').eq('role', 'super_admin').limit(1).single();
  if (!superAdmin) throw new Error('A super admin is needed as the onboarding actor — run seed:super-admin first.');

  // ─── 1. school (full entitlements, via the onboarding service) ───
  const school = await createSchool(
    {
      name: 'Greenfield International School',
      code: SCHOOL_CODE,
      board: 'CBSE',
      address: 'Survey No. 42, Baner–Pashan Link Road, Baner',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411045',
      contactName: ADMIN.fullName,
      contactEmail: ADMIN.email,
      contactPhone: '+91 20 6740 2200',
    } as Parameters<typeof createSchool>[0],
    superAdmin.id as string,
  );
  const schoolId = school.id as string;
  console.log(`School created: ${school.name} (${SCHOOL_CODE})`);

  // ─── 2. principal / school admin ───
  const { data: adminAuth, error: adminErr } = await db.auth.admin.createUser({ email: ADMIN.email, password: PASSWORD, email_confirm: true });
  if (adminErr || !adminAuth.user) throw new Error(`admin: ${adminErr?.message}`);
  await db.from('user_profiles').insert({
    id: adminAuth.user.id, school_id: schoolId, role: 'school_admin', full_name: ADMIN.fullName,
    has_logged_in_ever: true, first_login_at: iso(daysAgo(60)), last_seen_at: iso(daysAgo(0, 9, 12)), using_issued_password: false,
  });

  // ─── 3. sections ───
  await db.from('class_sections').insert(
    SECTIONS.map((s) => ({ school_id: schoolId, academic_year: year, class_num: s.classNum, section_label: s.section })),
  );
  const { data: sectionRows } = await db.from('class_sections').select('id, class_num, section_label').eq('school_id', schoolId);
  const sectionId = (c: number, s: string) => sectionRows!.find((r) => r.class_num === c && r.section_label === s)!.id as string;

  // ─── 4. teachers (portal import service) ───
  const tImport = await importTeachers(
    schoolId,
    TEACHERS.map((t) => ({ full_name: t.full_name, employee_id: t.employee_id, specialization: t.specialization, classes_taught: [...t.classes] })),
  );
  if (tImport.errors.length) throw new Error(`teacher import: ${JSON.stringify(tImport.errors)}`);
  const teacherId: Record<string, string> = {};
  const teacherLogin: Record<string, string> = {};
  for (const t of TEACHERS) {
    const cred = tImport.credentials.find((c) => c.fullName === t.full_name)!;
    const { data: p } = await db.from('user_profiles').select('id').eq('login_id', cred.username).single();
    teacherId[t.key] = p!.id as string;
    teacherLogin[t.key] = cred.username;
    await db.auth.admin.updateUserById(p!.id as string, { password: PASSWORD });
    await db.from('teacher_profiles').update({ designation: t.designation }).eq('user_id', p!.id);
  }
  console.log(`Teachers created: ${TEACHERS.length}`);

  // teaching assignments + class teachers
  const assignments: { school_id: string; teacher_id: string; class_section_id: string; subject: string }[] = [];
  for (const s of SECTIONS) {
    for (const subject of SUBJECTS[s.classNum]!) {
      assignments.push({ school_id: schoolId, teacher_id: teacherId[teacherFor(s.classNum, s.section, subject)]!, class_section_id: sectionId(s.classNum, s.section), subject });
    }
    await db.from('class_sections').update({ class_teacher_id: teacherId[CLASS_TEACHER[`${s.classNum}${s.section}`]!] }).eq('id', sectionId(s.classNum, s.section));
  }
  await db.from('teaching_assignments').insert(assignments);

  // ─── 5. students (portal import service) ───
  const used = new Set<string>();
  const rows: { full_name: string; class_num: number; section: string; roll_number: string }[] = [];
  for (const s of SECTIONS) {
    for (let i = 1; i <= s.size; i++) {
      let name = '';
      do name = `${pick(FIRST)} ${pick(LAST)}`; while (used.has(name));
      used.add(name);
      rows.push({ full_name: name, class_num: s.classNum, section: s.section, roll_number: String(i) });
    }
  }
  // alphabetical within each section, roll numbers follow — how school registers are kept
  rows.sort((a, b) => a.class_num - b.class_num || a.section.localeCompare(b.section) || a.full_name.localeCompare(b.full_name));
  const rollCounter: Record<string, number> = {};
  for (const r of rows) r.roll_number = String((rollCounter[`${r.class_num}${r.section}`] = (rollCounter[`${r.class_num}${r.section}`] ?? 0) + 1));

  const sImport = await importStudents(schoolId, rows);
  if (sImport.errors.length) throw new Error(`student import: ${JSON.stringify(sImport.errors)}`);
  console.log(`Students created: ${sImport.created}`);

  type Stu = { id: string; name: string; classNum: number; section: string; login: string; pin?: string; skill: number; atRisk: boolean };
  const students: Stu[] = [];
  for (const c of sImport.credentials) {
    const { data: p } = await db.from('user_profiles').select('id').eq('login_id', c.username).single();
    students.push({ id: p!.id as string, name: c.fullName, classNum: c.classNum, section: c.section, login: c.username, pin: c.pin, skill: 0.55 + rand() * 0.4, atRisk: false });
  }
  // two or three students per large section genuinely need attention
  for (const key of ['7A', '7B', '10A', '10B', '3A']) {
    const group = students.filter((s) => `${s.classNum}${s.section}` === key);
    group[group.length - 2]!.atRisk = true;
    if (key === '10A' || key === '7A') group[3]!.atRisk = true;
  }
  for (const s of students.filter((x) => x.atRisk)) s.skill = 0.32 + rand() * 0.1;

  // class 5-10 share the showcase password; featured class 1-4 students get easy PINs
  const FEATURED_PIN: Record<string, string> = {};
  for (const s of students) {
    if (s.classNum >= 5) await db.auth.admin.updateUserById(s.id, { password: PASSWORD });
  }
  for (const key of ['1A', '2A', '3A', '3B', '4A']) {
    const first = students.find((s) => `${s.classNum}${s.section}` === key)!;
    first.pin = { '1A': '1357', '2A': '2468', '3A': '3690', '3B': '3579', '4A': '4826' }[key]!;
    FEATURED_PIN[key] = first.pin;
    await db.from('student_profiles').update({ pin_hash: await bcrypt.hash(first.pin, 10) }).eq('user_id', first.id);
  }

  // ─── 6. engagement: XP, streaks, logins ───
  const loginEvents: Record<string, unknown>[] = [];
  const streakLogs: Record<string, unknown>[] = [];
  for (const s of students) {
    const streak = s.atRisk ? 0 : randInt(2, 24);
    const xp = s.atRisk ? randInt(120, 420) : randInt(650, 4200);
    const lastSeen = s.atRisk ? daysAgo(randInt(5, 9), randInt(15, 19)) : daysAgo(randInt(0, 1), randInt(8, 20), randInt(0, 59));
    // `level` is a generated column (derived from xp) — never written directly.
    const { error: spErr } = await db.from('student_profiles').update({
      xp, streak, longest_streak: streak + randInt(0, 12),
    }).eq('user_id', s.id);
    if (spErr) throw new Error(`student_profiles ${s.name}: ${spErr.message}`);
    await db.from('user_profiles').update({
      has_logged_in_ever: true, first_login_at: iso(daysAgo(randInt(40, 70))), last_seen_at: iso(lastSeen), using_issued_password: false,
    }).eq('id', s.id);

    const activeDays = new Set<number>();
    for (let d = 0; d < streak; d++) activeDays.add(d + (s.atRisk ? 5 : 0));
    for (let d = 0; d < 30; d++) if (rand() < (s.atRisk ? 0.15 : 0.55)) activeDays.add(d + (s.atRisk ? 5 : 0));
    for (const d of activeDays) {
      streakLogs.push({ student_id: s.id, logged_date: dateOnly(daysAgo(d)), xp_earned: randInt(20, 140) });
      loginEvents.push({ user_id: s.id, school_id: schoolId, role: 'student', method: s.classNum <= 4 ? 'pin' : 'password', created_at: iso(daysAgo(d, randInt(8, 20), randInt(0, 59))) });
    }
  }
  for (const key of Object.keys(teacherId)) {
    await db.from('user_profiles').update({
      has_logged_in_ever: true, first_login_at: iso(daysAgo(randInt(55, 75))), last_seen_at: iso(daysAgo(0, randInt(8, 16), randInt(0, 59))), using_issued_password: false,
    }).eq('id', teacherId[key]!);
    for (let d = 0; d < 30; d++) {
      if (d % 7 === 6 || rand() < 0.15) continue; // Sundays + the odd day off
      loginEvents.push({ user_id: teacherId[key], school_id: schoolId, role: 'teacher', method: 'password', created_at: iso(daysAgo(d, randInt(7, 9), randInt(0, 59))) });
    }
  }
  for (let d = 0; d < 30; d++) {
    if (d % 7 !== 6) loginEvents.push({ user_id: adminAuth.user.id, school_id: schoolId, role: 'school_admin', method: 'password', created_at: iso(daysAgo(d, 9, randInt(0, 30))) });
  }
  for (let i = 0; i < streakLogs.length; i += 500) await db.from('streak_logs').insert(streakLogs.slice(i, i + 500));
  for (let i = 0; i < loginEvents.length; i += 500) await db.from('login_events').insert(loginEvents.slice(i, i + 500));
  console.log(`Engagement: ${streakLogs.length} active days, ${loginEvents.length} logins`);

  // ─── 7. badges ───
  const { data: badges } = await db.from('badges').select('id');
  if (badges?.length) {
    const sb: Record<string, unknown>[] = [];
    for (const s of students) {
      const n = s.atRisk ? 1 : randInt(1, Math.min(5, badges.length));
      const shuffled = [...badges].sort(() => rand() - 0.5).slice(0, n);
      for (const b of shuffled) sb.push({ student_id: s.id, badge_id: b.id, earned_at: iso(daysAgo(randInt(1, 40))) });
    }
    await db.from('student_badges').insert(sb);
  }

  // ─── 8. games (classes 1-4) ───
  const { data: games } = await db.from('games_catalog').select('game_id, class_num').eq('is_active', true).lte('class_num', 4);
  const ga: Record<string, unknown>[] = [];
  for (const s of students.filter((x) => x.classNum <= 4)) {
    const pool = (games ?? []).filter((g) => g.class_num === s.classNum);
    const played = [...pool].sort(() => rand() - 0.5).slice(0, Math.floor(pool.length * (s.atRisk ? 0.15 : 0.35 + rand() * 0.4)));
    for (const g of played) {
      ga.push({ student_id: s.id, game_id: g.game_id, stars: s.atRisk ? randInt(1, 2) : randInt(2, 3), best_score: randInt(60, 100), attempts_count: randInt(1, 6), last_played_at: iso(daysAgo(randInt(0, 20), randInt(9, 19))) });
    }
  }
  if (ga.length) await db.from('game_attempts').insert(ga);
  console.log(`Game progress rows: ${ga.length}`);

  // ─── 9. subject progress ───
  const sp: Record<string, unknown>[] = [];
  for (const s of students) {
    for (const subject of SUBJECTS[s.classNum]!) {
      const total = randInt(10, 15);
      const done = s.atRisk ? randInt(1, 3) : randInt(4, Math.min(total - 2, 10));
      sp.push({ student_id: s.id, subject, class_num: s.classNum, chapters_done: done, total_chapters: total, last_chapter: `Chapter ${done}`, last_updated: iso(daysAgo(randInt(0, 6))) });
    }
  }
  await db.from('subject_progress').insert(sp);

  // ─── 10. labs + timetable ───
  await db.from('labs').insert([
    { school_id: schoolId, name: 'Physics Lab', seat_capacity: 40, location: 'Science Block, 1st floor' },
    { school_id: schoolId, name: 'Chemistry Lab', seat_capacity: 36, location: 'Science Block, 2nd floor' },
    { school_id: schoolId, name: 'Computer Lab', seat_capacity: 40, location: 'Main Building, Ground floor' },
  ]);
  await buildTimetable(schoolId, year, sectionId, teacherId);

  // ─── 11. exams, questions, results ───
  for (const e of EXAMS) {
    const author = teacherId[e.by]!;
    const sections = SECTIONS.filter((s) => s.classNum === e.classNum);
    const start = e.ago > 0 ? daysAgo(e.ago, 9, 0) : daysAgo(e.ago, 9, 0);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const status = 'draft' in e && e.draft ? 'draft' : 'upcoming' in e && e.upcoming ? 'published' : 'closed';
    const marksEach = e.qs.length >= 6 ? 5 : 10;
    const { data: exam, error: examErr } = await db.from('exams').insert({
      school_id: schoolId, created_by: author, title: e.title, subject: e.subject, class_num: e.classNum,
      duration_min: e.qs.length >= 6 ? 30 : 20, total_marks: marksEach * e.qs.length, status,
      starts_at: status === 'draft' ? null : iso(start), ends_at: status === 'draft' ? null : iso(end),
      created_at: iso(daysAgo(Math.max(e.ago, 0) + 4)),
      results_released_at: e.released ? iso(daysAgo(Math.max(e.ago - 1, 0), 16)) : null, results_released_by: e.released ? author : null,
    }).select('id').single();
    if (examErr || !exam) throw new Error(`exam ${e.title}: ${examErr?.message}`);

    const qRows = e.qs.map(([text, opts, correct], i) => ({
      exam_id: exam.id, type: 'mcq', text, marks: marksEach, order_index: i,
      options: opts.map((o, j) => ({ id: 'abcd'[j], text: o, isCorrect: j === correct })),
      correct_answer: 'abcd'[correct as number],
    }));
    const { data: qs } = await db.from('questions').insert(qRows).select('id, correct_answer, marks, options');
    if (status === 'draft') continue;

    const roster = students.filter((s) => s.classNum === e.classNum);
    await db.from('exam_assignments').insert(roster.map((s) => ({
      exam_id: exam.id, student_id: s.id, class_section_id: sectionId(s.classNum, s.section), starts_at: iso(start), ends_at: iso(end), assigned_at: iso(daysAgo(Math.max(e.ago, 0) + 3)),
    })));
    if (status !== 'closed') continue;

    for (const s of roster) {
      if (s.atRisk && rand() < 0.2) continue; // the odd absentee
      const started = new Date(start.getTime() + randInt(0, 6) * 60000);
      const submitted = new Date(started.getTime() + randInt(14, 28) * 60000);
      let total = 0;
      const answers = qs!.map((q) => {
        const right = rand() < s.skill;
        const opts = q.options as { id: string }[];
        const chosen = right ? q.correct_answer : pick(opts.filter((o) => o.id !== q.correct_answer)).id;
        const score = right ? q.marks : 0;
        total += score as number;
        return { question_id: q.id, selected_option_id: chosen, is_correct: right, auto_score: score, final_score: score };
      });
      const max = marksEach * e.qs.length;
      const { data: sub } = await db.from('exam_submissions').insert({
        exam_id: exam.id, student_id: s.id, started_at: iso(started), submitted_at: iso(submitted), deadline_at: iso(end),
        auto_submitted: false, total_score: total, max_score: max, is_reviewed: true, grading_status: 'graded',
        xp_awarded: Math.round((total / max) * 50),
      }).select('id').single();
      await db.from('exam_answers').insert(answers.map((a) => ({ ...a, exam_submission_id: sub!.id })));
    }
  }
  console.log(`Exams created: ${EXAMS.length}`);

  // ─── 12. tasks ───
  const TASKS = [
    { by: 'anita', classNum: 7, subject: 'Mathematics', title: 'Integers — Practice Worksheet', type: 'practice', due: -2, xp: 30 },
    { by: 'anita', classNum: 10, subject: 'Mathematics', title: 'Real Numbers — Board PYQ Set (2019–2024)', type: 'pyq', due: 3, xp: 50 },
    { by: 'anita', classNum: 10, subject: 'Mathematics', title: 'Read: Polynomials, Exercise 2.2', type: 'reading', due: -5, xp: 20 },
    { by: 'rajesh', classNum: 7, subject: 'Science', title: 'Motion & Time — Lab Observation Sheet', type: 'custom', due: 2, xp: 40 },
    { by: 'arjun', classNum: 10, subject: 'Science', title: 'Balancing Chemical Equations — Practice', type: 'practice', due: 1, xp: 40 },
  ] as const;
  for (const t of TASKS) {
    const { data: task } = await db.from('tasks').insert({
      school_id: schoolId, created_by: teacherId[t.by], title: t.title, subject: t.subject, task_type: t.type, xp_reward: t.xp,
      due_date: dateOnly(daysAgo(-t.due)), batch_id: t.classNum <= 4 ? 1 : t.classNum <= 8 ? 2 : 3, created_at: iso(daysAgo(Math.max(-t.due, 0) + 6)),
      instructions: 'Complete all questions and submit before the due date.',
    }).select('id').single();
    const roster = students.filter((s) => s.classNum === t.classNum);
    await db.from('task_assignments').insert(roster.map((s) => {
      const done = !s.atRisk && rand() < (t.due < 0 ? 0.85 : 0.55);
      return {
        task_id: task!.id, student_id: s.id,
        status: done ? 'completed' : s.atRisk ? 'not_started' : pick(['in_progress', 'not_started', 'in_review'] as const),
        xp_awarded: done ? t.xp : 0, completed_at: done ? iso(daysAgo(randInt(0, 4), randInt(16, 21))) : null,
      };
    }));
  }

  // ─── 13. credentials sheet ───
  const lines = ['role,name,class,login,password_or_pin'];
  lines.push(`School Admin (Principal),${ADMIN.fullName},,${ADMIN.email},${PASSWORD}`);
  for (const t of TEACHERS) lines.push(`Teacher (${t.specialization}),${t.full_name},,${teacherLogin[t.key]},${PASSWORD}`);
  for (const s of students) {
    const secret = s.classNum <= 4 ? (s.pin ? `PIN ${s.pin}` : '') : PASSWORD;
    lines.push(`Student,${s.name},${s.classNum}-${s.section},${s.login},${secret}`);
  }
  writeFileSync('greenfield-logins.csv', lines.join('\n'));

  console.log('\n──────── Showcase logins ────────');
  console.log(`School code: ${SCHOOL_CODE}   Password (all staff + classes 5-10): ${PASSWORD}`);
  console.log(`Principal / School Admin: ${ADMIN.fullName} — ${ADMIN.email}`);
  for (const k of ['anita', 'rajesh', 'arjun', 'priya'] as const) console.log(`Teacher: ${TEACHERS.find((t) => t.key === k)!.full_name} — ${teacherLogin[k]}`);
  for (const key of ['3A', '7A', '10A']) {
    const s = students.find((x) => `${x.classNum}${x.section}` === key)!;
    console.log(`Class ${key}: ${s.name} — ${s.login}${s.classNum <= 4 ? ` (PIN ${s.pin})` : ''}`);
  }
  console.log('Full list: api/greenfield-logins.csv');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
