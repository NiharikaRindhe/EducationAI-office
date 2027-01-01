import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { admin, provisionFixtures, teardownFixtures, type Fixtures } from './fixtures.js';
import { API, api, login, rest, type Actor } from './helpers.js';

/**
 * Bugs that reached a working build once. Each test fails on the code as it
 * was before the fix.
 */

let f: Fixtures;
let schoolAdmin: Actor;
let teacher: Actor;
let a1: Actor;
const sb = admin();

beforeAll(async () => {
  f = await provisionFixtures();
  schoolAdmin = await login(f.schoolAdminA.email, f.schoolAdminA.password);
  teacher = await login(f.teacherA.email, f.teacherA.password);
  a1 = await login(f.studentA1.email, f.studentA1.password);
});

afterAll(async () => {
  if (!f) return;
  // Accounts these tests created through the API.
  const known = [f.schoolAdminA, f.studentA1, f.studentA2, f.teacherA].map((u) => u.id);
  const { data } = await sb.from('user_profiles').select('id').eq('school_id', f.schoolAId);
  for (const row of data ?? []) {
    if (known.includes(row.id as string)) continue;
    // The child who signed in by PIN has a register entry and a streak day.
    for (const table of ['session_participants', 'streak_logs']) await sb.from(table).delete().eq('student_id', row.id);
    await sb.auth.admin.deleteUser(row.id as string);
  }
  await teardownFixtures(f);
});

const post = (path: string, body: unknown) =>
  fetch(`${API}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

async function importCsv(csv: string) {
  const form = new FormData();
  form.append('file', new Blob([csv], { type: 'text/csv' }), 'roster.csv');
  const res = await fetch(`${API}/school-admin/students/import`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${schoolAdmin.token}` },
    body: form,
  });
  return { status: res.status, body: await res.json() };
}

describe('sessions', () => {
  it('renews an access token, and logging out ends the session on the server', async () => {
    const first = (await (await post('/auth/login', { email: f.studentA2.email, password: f.studentA2.password })).json()) as {
      accessToken: string;
      refreshToken: string;
    };
    const res = await post('/auth/refresh', { refreshToken: first.refreshToken });
    expect(res.status).toBe(200);
    const next = (await res.json()) as { accessToken: string; refreshToken: string };

    const me = () => fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${next.accessToken}` } });
    expect((await me()).status).toBe(200);

    const out = await fetch(`${API}/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${next.accessToken}` } });
    expect(out.status).toBe(204);
    expect((await me()).status).toBe(401);
    expect((await post('/auth/refresh', { refreshToken: next.refreshToken })).status).toBe(401);
  });

  it('rejects a made-up refresh token', async () => {
    expect((await post('/auth/refresh', { refreshToken: 'nope' })).status).toBe(401);
  });

  it('guessing one account does not lock out everyone else at the same address', async () => {
    const victim = `zz-victim-${Date.now()}`;
    let last = 0;
    for (let i = 0; i < 11; i++) last = (await post('/auth/login', { loginId: victim, password: 'x' })).status;
    expect(last).toBe(429);
    expect((await post('/auth/login', { loginId: `${victim}-other`, password: 'x' })).status).toBe(401);
  });

  it('a mistyped current password is not reported as a dead session', async () => {
    const res = await api(teacher, '/auth/password', {
      method: 'PATCH',
      body: JSON.stringify({ currentPassword: 'wrong', newPassword: 'Something-Else-1' }),
    });
    expect(res.status).toBe(422);
  });
});

describe('requests', () => {
  it('answers malformed JSON with 400, not 500', async () => {
    const res = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
    expect(res.status).toBe(400);
  });
});

describe('student import', () => {
  it('importing the same file twice creates nobody the second time', async () => {
    const csv = 'full_name,class_num,section,roll_number\nZZ-ISO Imp One,7,A,1\nZZ-ISO Imp Two,7,A,\n';
    expect((await importCsv(csv)).body.created).toBe(2);
    const again = await importCsv(csv);
    expect(again.body.created).toBe(0);
    expect(again.body.errors.map((e: { row: number }) => e.row)).toEqual([2, 3]);
  });

  it('allows a namesake who has their own roll number', async () => {
    const { body } = await importCsv('full_name,class_num,section,roll_number\nZZ-ISO Imp One,7,A,2\n');
    expect(body.created).toBe(1);
  });

  it('reports the real line of a clash even after an earlier bad line', async () => {
    const { body } = await importCsv(
      'full_name,class_num,section,roll_number\nZZ-ISO Bad,99,A,\n   ,7,A,\nZZ-ISO Someone,7,A,1\n',
    );
    expect(body.created).toBe(0);
    expect(body.errors.map((e: { row: number }) => e.row).sort()).toEqual([2, 3, 4]);
  });

  it('names the problem line of an unreadable file', async () => {
    const { status, body } = await importCsv('full_name,class_num,section\nZZ-ISO Ok,7,A\nZZ-ISO "Bad,7,A\n');
    expect(status).toBe(422);
    expect(body.error.message).toMatch(/line 3/);
  });

  it('refuses a blank name and a taken roll number when adding or editing one student', async () => {
    const add = (body: unknown) => api(schoolAdmin, '/school-admin/students', { method: 'POST', body: JSON.stringify(body) });
    expect((await add({ fullName: '    ', classNum: 7, section: 'A' })).status).toBe(422);
    expect((await add({ fullName: 'ZZ-ISO New', classNum: 7, section: 'a', rollNumber: ' 1 ' })).status).toBe(422);

    const edit = (body: unknown) =>
      api(schoolAdmin, `/school-admin/students/${f.studentA1.id}`, { method: 'PATCH', body: JSON.stringify(body) });
    expect((await edit({ classNum: 7, section: 'A', rollNumber: '1' })).status).toBe(422);
    expect((await edit({ rollNumber: '55' })).status).toBe(200);
    expect((await edit({ rollNumber: '55' })).status).toBe(200); // saving it unchanged is not a clash with itself
  });
});

describe('live class', () => {
  it('a Class 1-4 PIN sign-in puts the child on the register', async () => {
    const added = await api(schoolAdmin, '/school-admin/students', {
      method: 'POST',
      body: JSON.stringify({ fullName: 'ZZ-ISO Little', classNum: 1, section: 'A' }),
    });
    const { pin, username } = (await added.json()) as { pin: string; username: string };
    const { data: child } = await sb.from('user_profiles').select('id').eq('login_id', username).single();
    const { data: school } = await sb.from('schools').select('code').eq('id', f.schoolAId).single();

    const { data: live } = await sb
      .from('live_sessions')
      .insert({ teacher_id: teacher.id, school_id: f.schoolAId, class_num: 1, section: 'A' })
      .select('id')
      .single();

    const res = await post('/auth/pin-login', { schoolCode: school!.code, studentId: child!.id, pin });
    expect(res.status).toBe(200);
    const list = (await (await api(teacher, `/teacher/sessions/${live!.id}/participants`)).json()) as { student_id: string }[];
    expect(list.map((p) => p.student_id)).toContain(child!.id);
  });

  it("refuses to join another school's class by id", async () => {
    const { data: live } = await sb
      .from('live_sessions')
      .insert({ teacher_id: teacher.id, school_id: f.schoolBId, class_num: 6, section: 'A' })
      .select('id')
      .single();
    const res = live && (await api(a1, '/student/sessions/join', { method: 'POST', body: JSON.stringify({ sessionId: live.id }) }));
    expect(live).not.toBeNull();
    expect(res!.status).toBe(404);
  });
});

describe('exams', () => {
  it('gives time left by the server clock, and shows marks only once released', async () => {
    const j = async (r: Response) => (await r.json()) as Record<string, never> & { id: string };
    const exam = await j(await api(teacher, '/teacher/exams', {
      method: 'POST',
      body: JSON.stringify({ title: 'ZZ-ISO exam', subject: 'English', classNum: 6, durationMin: 30 }),
    }));
    await api(teacher, `/teacher/exams/${exam.id}/questions`, {
      method: 'POST',
      body: JSON.stringify({ type: 'true_false', text: 'Water is wet', correctAnswer: 'True', marks: 1 }),
    });
    const { data: section } = await sb.from('class_sections').select('id')
      .eq('school_id', f.schoolAId).eq('class_num', 6).eq('section_label', 'A').single();
    const published = await api(teacher, `/teacher/exams/${exam.id}/publish`, {
      method: 'POST',
      body: JSON.stringify({ assignTo: { mode: 'sections', sections: [{ sectionId: section!.id }] } }),
    });
    expect(published.ok).toBe(true);

    const paper = (await (await api(a1, `/student/exams/${exam.id}/paper`)).json()) as { examSubmissionId: string; secondsRemaining: number };
    expect(paper.secondsRemaining).toBeGreaterThan(1700);
    expect(paper.secondsRemaining).toBeLessThanOrEqual(1800);

    // The direct database path: allowed rows must be readable, not an error.
    const direct = await rest(a1, '/exams?select=id');
    expect(direct.status).toBe(200);
    expect(((await direct.json()) as { id: string }[]).map((e) => e.id)).toEqual([exam.id]);
    expect(await (await rest(a1, '/questions?select=id')).json()).toEqual([]);

    await api(a1, `/student/exam-submissions/${paper.examSubmissionId}/submit`, { method: 'POST' });
    const mine = async () =>
      ((await (await api(a1, '/student/exams')).json()) as { id: string; result: unknown }[]).find((e) => e.id === exam.id)!;
    expect((await mine()).result).toBeNull();
    await api(teacher, `/teacher/exams/${exam.id}/results-released`, { method: 'POST', body: JSON.stringify({ released: true }) });
    expect((await mine()).result).not.toBeNull();
  });

  const send = async (method: string, path: string, body: object) => {
    const r = await api(teacher, path, { method, body: JSON.stringify(body) });
    return { ...((await r.json().catch(() => ({}))) as { id: string }), status: r.status };
  };

  it('limits marks to what the question is worth, and to answers in that exam', async () => {
    const make = async () => {
      const e = await send('POST', '/teacher/exams', { title: 'ZZ-ISO marks', subject: 'Science', classNum: 6 });
      const q = await send('POST', `/teacher/exams/${e.id}/questions`, { type: 'short_answer', text: 'Why?', marks: 2 });
      const { data: sub } = await sb.from('exam_submissions').insert({ exam_id: e.id, student_id: f.studentA1.id, question_seed: 'x', submitted_at: new Date().toISOString() }).select('id').single();
      const { data: ans } = await sb.from('exam_answers').insert({ exam_submission_id: sub!.id, question_id: q.id, student_answer: 'Because.' }).select('id').single();
      return { examId: e.id, submissionId: sub!.id as string, answerId: ans!.id as string };
    };
    const one = await make();
    const two = await make();
    try {
      const mark = (examId: string, answerId: string, finalScore: number) => send('PUT', `/teacher/exams/${examId}/answers/${answerId}/score`, { finalScore });
      expect((await mark(one.examId, one.answerId, 99)).status).toBe(422);
      expect((await mark(one.examId, two.answerId, 1)).status).toBe(404);
      expect((await mark(one.examId, one.answerId, 2)).status).toBe(204);
    } finally {
      for (const x of [one, two]) {
        await sb.from('exam_answers').delete().eq('id', x.answerId);
        await sb.from('exam_submissions').delete().eq('id', x.submissionId);
        await sb.from('exams').delete().eq('id', x.examId);
      }
    }
  });

  it('refuses a computer-marked question that has no right answer', async () => {
    const e = await send('POST', '/teacher/exams', { title: 'ZZ-ISO keys', subject: 'Science', classNum: 6 });
    try {
      const add = async (q: object) => (await send('POST', `/teacher/exams/${e.id}/questions`, { text: 'A question', marks: 1, ...q })).status;
      expect(await add({ type: 'true_false' })).toBe(422);
      expect(await add({ type: 'fill_blank' })).toBe(422);
      expect(await add({ type: 'mcq', options: [{ id: 'a', text: 'x', isCorrect: false }, { id: 'b', text: 'y', isCorrect: false }] })).toBe(422);
      expect(await add({ type: 'true_false', correctAnswer: 'True' })).toBeLessThan(300);
    } finally {
      await sb.from('exams').delete().eq('id', e.id);
    }
  });
});

describe('tasks and timetable', () => {
  it('pays XP for a task once, however often it is re-ticked', async () => {
    await api(teacher, '/teacher/tasks', {
      method: 'POST',
      body: JSON.stringify({ title: 'ZZ-ISO task', subject: 'English', xpReward: 20, assignTo: { mode: 'students', studentIds: [f.studentA1.id] } }),
    });
    const { data: row } = await sb.from('task_assignments').select('id').eq('student_id', f.studentA1.id).single();
    const xp = async () => (await sb.from('student_profiles').select('xp').eq('user_id', f.studentA1.id).single()).data!.xp as number;
    const before = await xp();
    for (const status of ['completed', 'in_progress', 'completed']) {
      await api(a1, `/student/tasks/${row!.id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
    }
    expect((await xp()) - before).toBe(20);
  });

  it('refuses impossible times, and lists a slot back when the school year does not start in April', async () => {
    const month = new Date().getMonth() + 1; // a school year that starts this month
    await sb.from('schools').update({ academic_year_start_month: month }).eq('id', f.schoolAId);
    const section = (await (await api(schoolAdmin, '/school-admin/class-sections', {
      method: 'POST', body: JSON.stringify({ classNum: 8, section: 'A', sectionLabel: 'A' }),
    })).json()) as { id: string };
    const add = (startsAt: string, endsAt: string) => api(schoolAdmin, '/school-admin/timetable', {
      method: 'POST',
      body: JSON.stringify({ classSectionId: section.id, dayOfWeek: 1, periodNo: 1, startsAt, endsAt, subject: 'English' }),
    });
    expect((await add('25:99', '26:00')).status).toBe(422);
    expect((await add('11:00', '10:00')).status).toBe(422);
    expect((await add('09:00', '09:40')).status).toBe(201);
    const listed = await (await api(schoolAdmin, `/school-admin/timetable?classSectionId=${section.id}`)).json();
    expect(JSON.stringify(listed)).toContain('09:00');
  });

  it('treats a malformed id as not found, without database wording', async () => {
    const res = await api(a1, '/student/notes/not-a-uuid', { method: 'DELETE' });
    expect(res.status).toBe(404);
    expect(await res.text()).not.toMatch(/uuid|syntax/);
  });
});

describe('classroom sign-in list', () => {
  it("offers the school's real sections, and never a deactivated child", async () => {
    const add = async (fullName: string) => (await (await api(schoolAdmin, '/school-admin/students', {
      method: 'POST', body: JSON.stringify({ fullName, classNum: 2, section: 'E' }),
    })).json()) as { username: string };
    await add('ZZ-ISO Zoya');
    await add('ZZ-ISO Anu');
    const gone = await add('ZZ-ISO Gone');
    await sb.from('user_profiles').update({ is_active: false }).eq('login_id', gone.username);
    await sb.from('live_sessions').update({ is_active: false }).eq('teacher_id', teacher.id);
    await sb.from('live_sessions').insert({ teacher_id: teacher.id, school_id: f.schoolAId, class_num: 2, section: 'E' });

    const { data: school } = await sb.from('schools').select('code').eq('id', f.schoolAId).single();
    const get = (path: string) => fetch(`${API}/auth/${path}&schoolCode=${school!.code}&classNum=2`);
    expect(await (await get('pin-sections?')).json()).toEqual(['E']);
    const names = ((await (await get('pin-roster?section=E')).json()) as { fullName: string }[]).map((s) => s.fullName);
    expect(names).toEqual(['ZZ-ISO Anu', 'ZZ-ISO Zoya']);
    expect((await fetch(`${API}/auth/pin-sections?schoolCode=NOPE&classNum=2`)).status).toBeGreaterThanOrEqual(400);
  });
});

describe('games one class up', () => {
  it('can be saved by a child they are offered to, and by nobody else', async () => {
    const { data: child } = await sb.from('student_profiles').select('user_id').eq('user_id', f.studentA2.id).single();
    await sb.from('student_profiles').update({ class_num: 1 }).eq('user_id', child!.user_id);
    const kid = await login(f.studentA2.email, f.studentA2.password);
    const { data: own } = await sb.from('games_catalog').select('game_id, skill_tag').eq('class_num', 1).eq('is_active', true);
    const { data: up } = await sb.from('games_catalog').select('game_id, skill_tag').eq('class_num', 2).eq('is_active', true);
    const mine = own!.find((g) => up!.some((u) => u.skill_tag === g.skill_tag))!;
    const harder = up!.find((u) => u.skill_tag === mine.skill_tag)!;
    const play = (id: string) => api(kid, `/student/games/${id}/attempts`, { method: 'POST', body: JSON.stringify({ stars: 3, score: 5 }) });

    expect((await play(harder.game_id)).status).toBe(403);
    expect((await play(mine.game_id)).ok).toBe(true);
    const offered = (await (await api(kid, '/student/games')).json()) as { challengeGames: { gameId: string }[] };
    expect(offered.challengeGames.map((g) => g.gameId)).toContain(harder.game_id);
    expect((await play(harder.game_id)).ok).toBe(true);
    const after = (await (await api(kid, '/student/games')).json()) as { challengeGames: { gameId: string; stars: number }[] };
    expect(after.challengeGames.find((g) => g.gameId === harder.game_id)!.stars).toBe(3);
  });
});

describe('management rules', () => {
  const send = async (who: Actor, method: string, path: string, body?: object) => {
    const r = await api(who, path, { method, body: body && JSON.stringify(body) });
    return { ...((await r.json().catch(() => ({}))) as Record<string, unknown> & { id: string }), status: r.status };
  };

  it('a teacher cannot be in two classes at overlapping times', async () => {
    const { data: secs } = await sb.from('class_sections').select('id').eq('school_id', f.schoolAId).limit(2);
    const day = 6;
    const slot = (section: string, periodNo: number, startsAt: string, endsAt: string) =>
      send(schoolAdmin, 'POST', '/school-admin/timetable', { classSectionId: section, dayOfWeek: day, periodNo, startsAt, endsAt, subject: 'English', teacherId: f.teacherA.id });
    try {
      expect((await slot(secs![0]!.id, 10, '18:00', '18:40')).status).toBe(201);
      expect((await slot(secs![1]!.id, 11, '18:20', '19:00')).status).toBe(422);
      expect((await slot(secs![1]!.id, 11, '18:40', '19:20')).status).toBe(201); // back to back is fine
    } finally {
      await sb.from('timetable_slots').delete().eq('school_id', f.schoolAId).eq('day_of_week', day).gte('period_no', 10);
    }
  });

  it('an import reads the headings a school would write, and says what is wrong', async () => {
    const good = await importCsv('Student Name,Class,Section,Roll No.\nZz Heading One,VI,A,901\nZz Heading Two,Class 6 - B,,902\n');
    expect(good.body).toMatchObject({ created: 2, errors: [] });
    const bad = await importCsv('Pupil,Age\nSomeone,9\n');
    expect(bad.status).toBe(422);
    expect(JSON.stringify(bad.body)).toContain('needs a column for Name and Class');
  });

  it('moving a student into a new section creates it, and class sizes leave out those who left', async () => {
    const kid = await send(schoolAdmin, 'POST', '/school-admin/students', { fullName: 'Zz Mover', classNum: 8, section: 'A' });
    const { data: row } = await sb.from('user_profiles').select('id').eq('school_id', f.schoolAId).eq('full_name', 'Zz Mover').single();
    expect(kid.status).toBeLessThan(300);
    const size = async () => {
      const list = (await (await api(schoolAdmin, '/school-admin/class-sections')).json()) as { class_num: number; section_label: string; studentCount: number }[];
      return list.find((s) => s.class_num === 8 && s.section_label === 'Q')?.studentCount;
    };
    await send(schoolAdmin, 'POST', '/school-admin/students/bulk/move', { studentIds: [row!.id], classNum: 8, section: 'Q' });
    expect(await size()).toBe(1);
    await send(schoolAdmin, 'POST', '/school-admin/students/bulk/exit', { studentIds: [row!.id] });
    expect(await size()).toBe(0);
  });

  it('taking away the last class leaves a teacher with none, not with the whole year group', async () => {
    const t = await send(schoolAdmin, 'POST', '/school-admin/teachers', { fullName: 'Zz Unmapped' });
    const { data: row } = await sb.from('user_profiles').select('id').eq('school_id', f.schoolAId).eq('full_name', 'Zz Unmapped').single();
    const { data: sec } = await sb.from('class_sections').select('id').eq('school_id', f.schoolAId).eq('class_num', 6).limit(1).single();
    const who = await login(t.username as string, t.password as string);
    const mapped = await send(schoolAdmin, 'POST', '/school-admin/teaching-assignments', { teacherId: row!.id, classSectionId: sec!.id, subject: 'English' });
    const seen = async () => ((await (await api(who, '/teacher/students/directory')).json()) as { rows: unknown[] }).rows.length;
    expect(await seen()).toBeGreaterThan(0);
    await api(schoolAdmin, `/school-admin/teaching-assignments/${mapped.id}`, { method: 'DELETE' });
    expect(await seen()).toBe(0);
    expect((await send(who, 'POST', '/teacher/sessions/start', { classNum: 6, section: 'A' })).status).toBe(403);
  });
});
