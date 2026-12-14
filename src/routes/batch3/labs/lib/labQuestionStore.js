/**
 * Custom chemistry question storage for the embedded Chemistry Lab.
 *
 * Upstream (Virtual-LAB-master/src/lib/supabaseClient.js) talks to Supabase
 * straight from the browser with the anon key, against a table with no school
 * or user scoping. Here the platform API is the only path to the database:
 *
 *   - Teachers, in the Question Builder at /teacher/chemistry-questions,
 *     read and write their own questions (/teacher/chemistry-questions).
 *   - Students, in the lab, read every teacher's questions for their own
 *     class in their school (/student/chemistry/questions).
 *
 * The exported names and return shapes match upstream's, so Lab.jsx and
 * TeacherQuestionBuilder.jsx call these exactly as they call Supabase there.
 */

import { TEACHER_LAB_CLASS_KEY } from "../../../../lib/labAccess";

export const CUSTOM_QUESTIONS_KEY = "chem_lab_custom_questions";

/* Questions used to live in this localStorage key, and both the lab and the
   builder still read it once on mount before asking the server. Clearing it
   here (this module loads before either component mounts) stops a stale
   browser-only copy from flashing up, or being saved back over the real set. */
try {
  localStorage.removeItem(CUSTOM_QUESTIONS_KEY);
} catch {
  /* storage blocked: nothing to clear */
}

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

/** The builder only runs in the Teacher portal; everywhere else is the lab. */
const isTeacherPortal = () => window.location.hash.startsWith("#/teacher");

const headers = () => {
  const token = localStorage.getItem("eduai_access_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

async function call(path, init = {}) {
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers: headers() });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = body?.error?.message || `Server returned ${res.status}`;
    throw new Error(message);
  }
  return body;
}

/** Upstream gates cloud-sync wording on this. Questions are always saved to
 *  the platform database now. */
export const isSupabaseConfigured = () => true;

/** Where the questions come from:
 *   - a teacher previewing a class in Science Labs: what that class's students see;
 *   - a teacher in the Question Builder: their own questions;
 *   - a student: their own class's questions. */
function questionsPath() {
  if (window.location.hash.startsWith("#/teacher/labs")) {
    let classNum = "";
    try {
      classNum = localStorage.getItem(TEACHER_LAB_CLASS_KEY) ?? "";
    } catch {
      /* storage blocked */
    }
    return `/teacher/chemistry-questions/preview?class=${encodeURIComponent(classNum)}`;
  }
  return isTeacherPortal() ? "/teacher/chemistry-questions" : "/student/chemistry/questions";
}

/** Load the questions for whoever is looking (see questionsPath). */
export async function fetchQuestionsFromDb() {
  try {
    const path = questionsPath();
    const { questions } = await call(path);
    const data = Array.isArray(questions) ? questions : [];
    return { data, source: data.length > 0 ? "supabase" : "none" };
  } catch (err) {
    console.error("Failed to load custom chemistry questions:", err);
    return { data: [], source: "error", error: err.message };
  }
}

/** Save the teacher's whole question list (questions removed from it are
 *  deleted). Teachers only. */
export async function upsertQuestionsToDb(questions) {
  if (!isTeacherPortal()) return { success: false, error: "Only teachers can save questions." };
  try {
    await call("/teacher/chemistry-questions", {
      method: "PUT",
      body: JSON.stringify({ questions }),
    });
    return { success: true, source: "supabase" };
  } catch (err) {
    return { success: false, error: err.message, source: "error" };
  }
}

/** Remove one of the teacher's questions by id. */
export async function deleteQuestionFromDb(id) {
  if (!isTeacherPortal()) return { success: false, error: "Only teachers can delete questions." };
  try {
    await call(`/teacher/chemistry-questions/${encodeURIComponent(id)}`, { method: "DELETE" });
    return { success: true, source: "supabase" };
  } catch (err) {
    return { success: false, error: err.message, source: "error" };
  }
}

/** Remove all of the teacher's questions. Other teachers' questions stay. */
export async function clearAllQuestionsFromDb() {
  if (!isTeacherPortal()) return { success: false, error: "Only teachers can clear questions." };
  try {
    await call("/teacher/chemistry-questions", { method: "DELETE" });
    return { success: true, source: "supabase" };
  } catch (err) {
    return { success: false, error: err.message, source: "error" };
  }
}
