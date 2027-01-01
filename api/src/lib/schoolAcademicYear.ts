import { ApiError } from './errors.js';
import { supabaseAdmin } from './supabase.js';
import { currentAcademicYear } from './academicYear.js';

export async function getSchoolAcademicYearSettings(schoolId: string, now = new Date()) {
  const { data, error } = await supabaseAdmin
    .from('schools')
    .select('academic_year_start_month')
    .eq('id', schoolId)
    .single();
  if (error || !data) throw new ApiError('NOT_FOUND', 'School not found');

  const academicYearStartMonth = Number(data.academic_year_start_month) || 4;
  const calendarYear = currentAcademicYear(now, academicYearStartMonth);

  // The year a school is IN is the newest one it has classes for, not what the
  // calendar says. Sections, staffing and the timetable belong to a year, and
  // only the rollover makes the next year's. Going by the date alone, every
  // class, teacher mapping and PIN login vanished on 1 April until someone ran
  // the rollover, and a rollover run after that started from an empty year.
  const { data: latest } = await supabaseAdmin
    .from('class_sections')
    .select('academic_year')
    .eq('school_id', schoolId)
    .order('academic_year', { ascending: false })
    .limit(1)
    .maybeSingle();

  return {
    academicYearStartMonth,
    calendarYear,
    currentYear: (latest?.academic_year as string | undefined) ?? calendarYear,
  };
}

export async function currentAcademicYearForSchool(schoolId: string, now = new Date()) {
  return (await getSchoolAcademicYearSettings(schoolId, now)).currentYear;
}
