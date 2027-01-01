import { ImportErrors, IssuedLogins } from '../../components/shared/IssuedLogins';
import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  UploadCloud, Loader2, Download, Plus, AlertCircle, Printer, KeyRound,
  Search, X, GraduationCap, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Pencil,
  UserCheck, UserRoundX, BookOpenCheck, LogOut, Undo2, CheckSquare,
} from 'lucide-react';
import { api, ApiClientError } from '../../lib/api';
import { printCredentialSlips } from '../../lib/printSlips';
import { MetricCard, PortalPageHeader } from '../../components/shared/PortalPageHeader';

interface TeacherRow {
  id: string;
  full_name: string;
  is_active: boolean;
  exited_at?: string | null;
  exit_reason?: string | null;
  has_logged_in_ever: boolean;
  /** The school login ID, e.g. DEMO2024-T001. Null only for staff who
   *  predate it (lab in-charges), who still sign in with their email. */
  login_id: string | null;
  teacher_profiles: { employee_id: string | null; specialization: string | null; classes_taught: number[] } | null;
}

interface TeacherCredential {
  fullName: string;
  username: string;
  password: string;
}

interface ImportResult {
  created: number;
  errors: { row?: number; fullName?: string; reason: string }[];
  credentials: TeacherCredential[];
}

type SortKey = 'name' | 'loginId' | 'specialization' | 'employee';

/** Every class the API will accept (schemas/schoolAdmin.schema.ts caps at 1-10). */
const ALL_CLASSES = Array.from({ length: 10 }, (_, i) => i + 1);

const PAGE_SIZE = 50;

const inputCls =
  'w-full px-3 py-2 text-[13px] text-slate-800 bg-white border border-slate-300 rounded-lg outline-none transition-colors focus:border-slate-500 focus:ring-2 focus:ring-slate-100 placeholder:text-slate-400';

/**
 * "Classes taught" picker.
 *
 * Replaces a free-text box that asked for "6, 7, 8" and then silently dropped
 * anything it could not parse to a number — "Class 6", "6th", a stray full
 * stop, or the en dash in a pasted "6-8" all saved as *no* classes, with no
 * error. The teacher was then created with an empty scope and saw an empty
 * dashboard, which reads as a bug rather than a typo. Checkboxes cannot be
 * mistyped, and the list is the school's own classes rather than a blanket
 * 1-10, so it can't offer a class the school doesn't run.
 */
const ClassPicker: React.FC<{
  value: number[];
  onChange: (next: number[]) => void;
  options: number[];
}> = ({ value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  /* "Classes taught" is the last field in both modals, so a menu that always
     dropped downward hung outside the dialog and over the page behind it.
     Measured at open time rather than fixed, because the two modals put the
     field at different heights. */
  const [dropUp, setDropUp] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // Close on outside click / Escape. Both modals this renders in are dismissed
  // the same way, so the dropdown must not swallow the gesture.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const openMenu = () => {
    const rect = boxRef.current?.getBoundingClientRect();
    // ~300px is the menu at its tallest (10 rows + header); flip if it won't fit.
    setDropUp(!!rect && window.innerHeight - rect.bottom < 300 && rect.top > 300);
    setOpen(true);
  };

  const toggle = (n: number) =>
    onChange(value.includes(n) ? value.filter((v) => v !== n) : [...value, n].sort((a, b) => a - b));

  const label =
    value.length === 0 ? 'Select classes'
      : value.length === options.length ? 'All classes'
        : `Class ${value.join(', ')}`;

  return (
    <div className="relative" ref={boxRef}>
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openMenu())}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`${inputCls} flex cursor-pointer items-center justify-between gap-2 text-left`}
      >
        <span className={value.length ? 'text-slate-800' : 'text-slate-500'}>{label}</span>
        <ChevronDown
          size={14}
          className={`shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-multiselectable
          className={`absolute z-30 w-full rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg ${
            dropUp ? 'bottom-full mb-1' : 'mt-1'
          }`}
        >
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Select all that apply
            </span>
            {value.length > 0 && (
              <button
                type="button"
                onClick={() => onChange([])}
                className="cursor-pointer text-[11px] font-semibold text-slate-500 hover:text-slate-800"
              >
                Clear
              </button>
            )}
          </div>
          <div className="max-h-56 overflow-y-auto">
            {options.map((n) => (
              <label
                key={n}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  checked={value.includes(n)}
                  onChange={() => toggle(n)}
                  className="h-3.5 w-3.5 cursor-pointer accent-slate-900"
                />
                <span className="text-[13px] text-slate-700">Class {n}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const labelCls = 'block text-[12px] font-medium text-slate-600 mb-1';
const selectCls =
  'px-3 py-2 text-[13px] text-slate-700 bg-white border border-slate-300 rounded-lg outline-none cursor-pointer focus:border-slate-500';

/**
 * Defined at module scope on purpose. When this lived inside the page
 * component it was a NEW component type on every render, so React tore down
 * and rebuilt each sortable header on any state change — losing focus mid-
 * interaction. Sort state comes in as props instead of via closure.
 */
const SortHeader: React.FC<{
  label: string;
  k: SortKey;
  sortKey: SortKey;
  sortAsc: boolean;
  onSort: (k: SortKey) => void;
}> = ({ label, k, sortKey, sortAsc, onSort }) => (
  <button
    onClick={() => onSort(k)}
    className="inline-flex items-center gap-1 uppercase tracking-wider font-semibold cursor-pointer hover:text-slate-700"
  >
    {label}
    {sortKey === k && (sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
  </button>
);

function tp(t: TeacherRow) {
  return Array.isArray(t.teacher_profiles) ? (t.teacher_profiles as unknown as TeacherRow['teacher_profiles'][])[0] : t.teacher_profiles;
}

export const SchoolAdminTeachers: React.FC = () => {
  const [teachers, setTeachers] = useState<TeacherRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'never'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const [showImport, setShowImport] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [newName, setNewName] = useState('');
  const [newEmployeeId, setNewEmployeeId] = useState('');
  const [newSpecialization, setNewSpecialization] = useState('');
  const [newClasses, setNewClasses] = useState<number[]>([]);
  const [isAdding, setIsAdding] = useState(false);

  const [resetCredential, setResetCredential] = useState<TeacherCredential | null>(null);
  const [resettingId, setResettingId] = useState<string | null>(null);

  /* Editing an existing teacher. `editing` holds the row being edited; the
     four fields below are the working copy so Cancel really discards. */
  const [editing, setEditing] = useState<TeacherRow | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmployeeId, setEditEmployeeId] = useState('');
  const [editSpecialization, setEditSpecialization] = useState('');
  const [editClasses, setEditClasses] = useState<number[]>([]);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  // Former staff are hidden by default so the list is who actually works here.
  const [showFormer, setShowFormer] = useState(false);

  // Bulk selection — mirrors Students.tsx's bulk-action bar (#57).
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBulkWorking, setIsBulkWorking] = useState(false);

  const openEdit = (t: TeacherRow) => {
    setError('');
    const p = tp(t);
    setEditName(t.full_name);
    setEditEmployeeId(p?.employee_id ?? '');
    setEditSpecialization(p?.specialization ?? '');
    setEditClasses([...(p?.classes_taught ?? [])].sort((a, b) => a - b));
    setEditing(t);
  };

  /* Classes this school actually runs, so the picker can't offer a class it
     has no sections for. Falls back to the full 1-10 range while a school is
     still being set up, otherwise its first teachers could not be given any
     classes at all. */
  const [schoolClasses, setSchoolClasses] = useState<number[]>([]);

  useEffect(() => {
    void api
      .get<{ class_num: number }[]>('/school-admin/class-sections')
      .then((rows) => setSchoolClasses(
        [...new Set(rows.map((r) => r.class_num))]
          .filter((n) => Number.isInteger(n) && n >= 1 && n <= 10)
          .sort((a, b) => a - b),
      ))
      .catch(() => setSchoolClasses([]));
  }, []);

  const classOptions = schoolClasses.length > 0 ? schoolClasses : ALL_CLASSES;

  const loadTeachers = useCallback(async () => {
    setIsLoading(true);
    try {
      setTeachers(await api.get<TeacherRow[]>('/school-admin/teachers', showFormer ? { includeLeft: 'true' } : undefined));
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to load teachers');
    } finally {
      setIsLoading(false);
    }
  }, [showFormer]);

  useEffect(() => { void loadTeachers(); }, [loadTeachers]);

  // Distinct specializations actually in use, for the subject filter dropdown
  // — built from real data rather than a fixed subject list, since a school's
  // specializations aren't a fixed enum the way class numbers are.
  const subjectOptions = useMemo(
    () => Array.from(new Set(teachers.map((t) => tp(t)?.specialization).filter((s): s is string => !!s))).sort(),
    [teachers],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const rows = teachers.filter((t) => {
      const p = tp(t);
      if (classFilter && !(p?.classes_taught ?? []).includes(Number(classFilter))) return false;
      if (subjectFilter && p?.specialization !== subjectFilter) return false;
      if (statusFilter === 'active' && !t.has_logged_in_ever) return false;
      if (statusFilter === 'never' && t.has_logged_in_ever) return false;
      if (!q) return true;
      return (
        t.full_name.toLowerCase().includes(q) ||
        (t.login_id ?? '').toLowerCase().includes(q) ||
        (p?.employee_id ?? '').toLowerCase().includes(q) ||
        (p?.specialization ?? '').toLowerCase().includes(q)
      );
    });

    const dir = sortAsc ? 1 : -1;
    rows.sort((a, b) => {
      const pa = tp(a);
      const pb = tp(b);
      switch (sortKey) {
        case 'name':
          return dir * a.full_name.localeCompare(b.full_name);
        /* Numeric collation so T2 sorts before T10 if a school's roster
           ever outgrows the padding; unissued IDs sort last either way. */
        case 'loginId':
          return dir * (a.login_id ?? '').localeCompare(b.login_id ?? '', undefined, { numeric: true });
        case 'specialization':
          return dir * (pa?.specialization ?? '').localeCompare(pb?.specialization ?? '') || a.full_name.localeCompare(b.full_name);
        case 'employee':
          return dir * (pa?.employee_id ?? '').localeCompare(pb?.employee_id ?? '', undefined, { numeric: true });
      }
    });
    return rows;
  }, [teachers, searchQuery, classFilter, subjectFilter, statusFilter, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const loggedInCount = teachers.filter((teacher) => teacher.has_logged_in_ever).length;
  const unassignedCount = teachers.filter((teacher) => (tp(teacher)?.classes_taught ?? []).length === 0).length;
  const mappedClasses = new Set(teachers.flatMap((teacher) => tp(teacher)?.classes_taught ?? [])).size;

  useEffect(() => { setPage(1); }, [searchQuery, classFilter, subjectFilter, statusFilter]);
  // A page/filter change can leave a selection pointing at rows no longer on
  // screen — drop it rather than let a bulk action silently touch hidden rows.
  useEffect(() => { setSelectedIds(new Set()); }, [searchQuery, classFilter, subjectFilter, statusFilter, showFormer, page]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((v) => !v);
    else { setSortKey(key); setSortAsc(true); }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setIsImporting(true);
    try {
      const result = await api.upload<ImportResult>('/school-admin/teachers/import', file);
      setImportResult(result);
      setShowImport(false);
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Import failed');
    } finally {
      setIsImporting(false);
      e.target.value = '';
    }
  };

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsAdding(true);
    try {
      const credential = await api.post<TeacherCredential>('/school-admin/teachers', {
        fullName: newName,
        employeeId: newEmployeeId || undefined,
        specialization: newSpecialization || undefined,
        classesTaught: newClasses,
      });
      setImportResult({ created: 1, errors: [], credentials: [credential] });
      setNewName('');
      setNewEmployeeId('');
      setNewSpecialization('');
      setNewClasses([]);
      setShowAdd(false);
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to add teacher');
    } finally {
      setIsAdding(false);
    }
  };

  const handleResetPassword = async (teacher: TeacherRow) => {
    setError('');
    setResettingId(teacher.id);
    try {
      setResetCredential(await api.post<TeacherCredential>(`/school-admin/teachers/${teacher.id}/reset-password`));
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to reset password');
    } finally {
      setResettingId(null);
    }
  };

  const handleSaveEdit = async () => {
    if (!editing) return;
    setError('');
    setIsSavingEdit(true);
    try {
      await api.patch(`/school-admin/teachers/${editing.id}`, {
        fullName: editName.trim(),
        // Empty input means "clear this field", which the API models as null.
        // Sending '' would store an empty string and show as blank-but-set.
        employeeId: editEmployeeId.trim() || null,
        specialization: editSpecialization.trim() || null,
        classesTaught: editClasses,
      });
      setEditing(null);
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to save changes');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleToggleActive = async (teacher: TeacherRow) => {
    const next = !teacher.is_active;
    if (!next && !window.confirm(`Deactivate ${teacher.full_name}? They will be signed out and cannot log in until reactivated.`)) {
      return;
    }
    setError('');
    setTogglingId(teacher.id);
    try {
      await api.post(`/school-admin/teachers/${teacher.id}/active`, { isActive: next });
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to update account');
    } finally {
      setTogglingId(null);
    }
  };

  /**
   * "Remove from school" — records that the teacher has left. Their exams and
   * tasks stay attached to them; what goes is their login and their classes,
   * so no section is left with a class teacher who has gone.
   */
  const handleExit = async (teacher: TeacherRow) => {
    const reason = window.prompt(
      `Remove ${teacher.full_name} from the school?\n\n` +
        'They will be signed out, taken off the staff list, and unassigned from their classes. ' +
        'Their exams, tasks and marks are kept, and you can undo this from "Show former staff".\n\n' +
        'Reason (optional):',
      '',
    );
    if (reason === null) return; // cancelled

    setError('');
    setTogglingId(teacher.id);
    try {
      const res = await api.post<{ releasedAssignments: number; releasedSections: number; releasedSlots: number }>(
        `/school-admin/teachers/${teacher.id}/exit`,
        { reason: reason.trim() || undefined },
      );
      const bits = [
        res.releasedAssignments ? `${res.releasedAssignments} subject assignment${res.releasedAssignments === 1 ? '' : 's'}` : '',
        res.releasedSections ? `${res.releasedSections} class-teacher role${res.releasedSections === 1 ? '' : 's'}` : '',
        res.releasedSlots ? `${res.releasedSlots} timetable period${res.releasedSlots === 1 ? '' : 's'}` : '',
      ].filter(Boolean);
      setNotice(
        bits.length
          ? `${teacher.full_name} removed. Released ${bits.join(' and ')} — reassign these to someone else.`
          : `${teacher.full_name} removed from the school.`,
      );
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to remove teacher');
    } finally {
      setTogglingId(null);
    }
  };

  const handleReinstate = async (teacher: TeacherRow) => {
    setError('');
    setTogglingId(teacher.id);
    try {
      const res = await api.post<{ restoredAssignments: number; restoredSections: number; restoredSlots: number }>(
        `/school-admin/teachers/${teacher.id}/reinstate`,
      );
      const restored = (res.restoredAssignments ?? 0) + (res.restoredSections ?? 0) + (res.restoredSlots ?? 0);
      setNotice(
        restored
          ? `${teacher.full_name} is back, with ${res.restoredAssignments} subject assignment(s), ${res.restoredSections} class-teacher role(s), and ${res.restoredSlots} timetable period(s) restored.`
          : `${teacher.full_name} is back on the staff list.`,
      );
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to reinstate teacher');
    } finally {
      setTogglingId(null);
    }
  };

  const printSlips = (credentials: TeacherCredential[]) => {
    printCredentialSlips(
      credentials.map((c) => ({ fullName: c.fullName, username: c.username, roleLine: 'Teacher', password: c.password })),
      'Teacher Login Slips',
    );
  };

  // Exports the roster as currently filtered/sorted/shown — not just the
  // credentials of a just-created batch — so this is the "give me a copy of
  // this list" export the toolbar was missing (#57).
  const downloadRosterCsv = () => {
    const header = 'Full Name,Login ID,Employee ID,Specialization,Classes Taught,Status\n';
    const rows = filtered.map((t) => {
      const p = tp(t);
      const status = t.exited_at ? 'Left the school' : !t.is_active ? 'Deactivated' : t.has_logged_in_ever ? 'Active' : 'Never logged in';
      return `"${t.full_name}",${t.login_id ?? ''},${p?.employee_id ?? ''},"${p?.specialization ?? ''}","${(p?.classes_taught ?? []).join('|')}",${status}`;
    }).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher-directory.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSelected = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSelectAllOnPage = () => {
    // Former staff have no active-account actions to bulk-apply, so they're
    // excluded from "select all" entirely rather than counted then ignored.
    const pageIds = pageRows.filter((t) => !t.exited_at).map((t) => t.id);
    const allSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allSelected) pageIds.forEach((id) => next.delete(id));
      else pageIds.forEach((id) => next.add(id));
      return next;
    });
  };

  const selectedRows = pageRows.filter((t) => selectedIds.has(t.id) && !t.exited_at);

  const handleBulkActive = async (isActive: boolean) => {
    if (selectedRows.length === 0) return;
    if (!isActive && !window.confirm(`Deactivate ${selectedRows.length} teacher(s)? They will be signed out and cannot log in until reactivated.`)) return;
    setIsBulkWorking(true);
    setError('');
    try {
      await Promise.all(selectedRows.map((t) => api.post(`/school-admin/teachers/${t.id}/active`, { isActive })));
      setNotice(`${isActive ? 'Reactivated' : 'Deactivated'} ${selectedRows.length} teacher(s).`);
      setSelectedIds(new Set());
      await loadTeachers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Bulk update failed for one or more teachers');
    } finally {
      setIsBulkWorking(false);
    }
  };

  const handleBulkResetPasswords = async () => {
    if (selectedRows.length === 0) return;
    if (!window.confirm(`Reset the password for ${selectedRows.length} teacher(s)? Each will need their new password to sign in again.`)) return;
    setIsBulkWorking(true);
    setError('');
    try {
      const credentials = await Promise.all(
        selectedRows.map((t) => api.post<TeacherCredential>(`/school-admin/teachers/${t.id}/reset-password`)),
      );
      // Reuses the same print/CSV banner an import shows — the shape (name,
      // username, one-time password) is identical either way.
      setImportResult({ created: 0, errors: [], credentials });
      setSelectedIds(new Set());
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Password reset failed for one or more teachers');
    } finally {
      setIsBulkWorking(false);
    }
  };

  const downloadCredentialsCsv = () => {
    if (!importResult) return;
    const header = 'Full Name,Username,Password\n';
    const rows = importResult.credentials.map((c) => `"${c.fullName}",${c.username},${c.password}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher-credentials.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // A blank starting point beats re-typing the column line from memory —
  // one real example row so classes_taught's "6|7|8" separator is obvious
  // without having to re-read the caption above the drop zone (item #86).
  const downloadImportTemplate = () => {
    const header = 'full_name,employee_id,specialization,classes_taught\n';
    const example = 'Mrs. Gupta,EMP-104,Mathematics,"6|7|8"\n';
    const blob = new Blob([header + example], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher-import-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-5">
      <PortalPageHeader
        eyebrow="Faculty operations"
        title="Teacher directory"
        description="Keep faculty profiles, class mappings and account access accurate across the school."
        actions={(
          <>
            <button onClick={downloadRosterCsv} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50">
              <Download size={15} /> Export CSV
            </button>
            <button onClick={() => { setError(''); setShowImport(true); }} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50">
              <UploadCloud size={15} /> Import faculty
            </button>
            <button onClick={() => { setError(''); setShowAdd(true); }} className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-slate-800">
              <Plus size={15} /> Add teacher
            </button>
          </>
        )}
      >
        <div className="portal-metrics-grid">
          <MetricCard label="Total teachers" value={teachers.length} hint="faculty members" icon={<GraduationCap size={18} />} />
          <MetricCard label="Activated" value={loggedInCount} hint={`${teachers.length ? Math.round((loggedInCount / teachers.length) * 100) : 0}% signed in`} icon={<UserCheck size={18} />} tone="emerald" />
          <MetricCard label="Needs mapping" value={unassignedCount} hint="no classes" icon={<UserRoundX size={18} />} tone="amber" />
          <MetricCard label="Class coverage" value={mappedClasses} hint="classes mapped" icon={<BookOpenCheck size={18} />} tone="indigo" />
        </div>
      </PortalPageHeader>
      {/* Suppressed while a modal is open: both modals render this same error
          inline instead. A rejected save (a duplicate employee ID, say) other-
          wise painted the reason *behind* the overlay, so the form just looked
          like it had silently refused to submit. */}
      {error && !showAdd && !editing && !showImport && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-[13px] rounded-lg px-4 py-3 flex items-center gap-2">
          <AlertCircle size={15} /> {error}
          <button onClick={() => setError('')} className="ml-auto cursor-pointer"><X size={14} /></button>
        </div>
      )}

      {notice && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] rounded-lg px-4 py-3 flex items-center gap-2">
          <UserCheck size={15} /> {notice}
          <button onClick={() => setNotice('')} className="ml-auto cursor-pointer"><X size={14} /></button>
        </div>
      )}

      {importResult && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-semibold text-emerald-800">
              {importResult.created} account{importResult.created === 1 ? '' : 's'} created — keep the logins now, they are shown only once.
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => printSlips(importResult.credentials)} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-lg cursor-pointer">
                <Printer size={13} /> Print slips
              </button>
              <button onClick={downloadCredentialsCsv} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-lg cursor-pointer">
                <Download size={13} /> CSV
              </button>
              <button onClick={() => setImportResult(null)} className="text-emerald-500 hover:text-emerald-700 p-1 cursor-pointer"><X size={15} /></button>
            </div>
          </div>
          <IssuedLogins credentials={importResult.credentials} />
          <ImportErrors errors={importResult.errors} />
        </div>
      )}

      {resetCredential && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3.5 flex items-center justify-between gap-4">
          <div className="text-[13px] text-amber-900">
            <span className="font-semibold">{resetCredential.fullName}</span> — new password:{' '}
            <span className="font-mono font-semibold">{resetCredential.password}</span>
            <span className="block text-[12px] text-amber-600 mt-0.5">Login ID: <span className="font-mono">{resetCredential.username}</span></span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => printSlips([resetCredential])} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-amber-700 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-lg cursor-pointer">
              <Printer size={13} /> Print slip
            </button>
            <button onClick={() => setResetCredential(null)} className="text-amber-500 hover:text-amber-700 p-1.5 cursor-pointer"><X size={15} /></button>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="portal-toolbar">
        <div className="relative max-w-xs flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, login ID, employee ID, subject…"
            className={`${inputCls} pl-9`}
          />
        </div>
        <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className={selectCls}>
          <option value="">All classes</option>
          {Array.from({ length: 10 }, (_, i) => i + 1).map((c) => <option key={c} value={c}>Teaches Class {c}</option>)}
        </select>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className={selectCls} disabled={subjectOptions.length === 0}>
          <option value="">All subjects</option>
          {subjectOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)} className={selectCls}>
          <option value="all">All statuses</option>
          <option value="active">Has logged in</option>
          <option value="never">Never logged in</option>
        </select>

        <label className="inline-flex items-center gap-2 text-[12px] font-medium text-slate-600 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showFormer}
            onChange={(e) => setShowFormer(e.target.checked)}
            className="h-3.5 w-3.5 cursor-pointer accent-slate-700"
          />
          Show former staff
        </label>

        <div className="ml-auto rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
          {filtered.length} result{filtered.length === 1 ? '' : 's'}
        </div>
      </div>

      {/* Bulk action bar — same pattern as Students.tsx, scoped to the
          current page's selection so an action never silently reaches past
          what's actually on screen. */}
      {selectedRows.length > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5">
          <CheckSquare size={15} className="text-indigo-600 shrink-0" />
          <span className="text-[13px] font-semibold text-indigo-800">{selectedRows.length} selected</span>
          <div className="flex items-center gap-2 ml-2">
            <button onClick={() => void handleBulkActive(false)} disabled={isBulkWorking} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50">
              <UserRoundX size={12} /> Deactivate
            </button>
            <button onClick={() => void handleBulkActive(true)} disabled={isBulkWorking} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50">
              <UserCheck size={12} /> Reactivate
            </button>
            <button onClick={() => void handleBulkResetPasswords()} disabled={isBulkWorking} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50">
              {isBulkWorking ? <Loader2 size={12} className="animate-spin" /> : <KeyRound size={12} />} Reset passwords
            </button>
          </div>
          <button onClick={() => setSelectedIds(new Set())} className="ml-auto text-[12px] font-semibold text-indigo-500 hover:text-indigo-700 cursor-pointer">Clear</button>
        </div>
      )}

      {/* Table */}
      <div className="portal-panel">
        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="animate-spin text-slate-500" /></div>
        ) : pageRows.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-slate-500">
            <GraduationCap size={28} strokeWidth={1.5} />
            <p className="text-[13px]">{teachers.length === 0 ? 'No teachers yet — add or import to get started.' : 'No teachers match these filters.'}</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="portal-table w-full">
                <thead>
                  <tr className="bg-slate-50 text-left text-[11px] text-slate-500">
                    <th className="px-4 py-3 w-8">
                      <input
                        type="checkbox"
                        checked={pageRows.length > 0 && pageRows.every((t) => t.exited_at || selectedIds.has(t.id))}
                        onChange={toggleSelectAllOnPage}
                        className="h-3.5 w-3.5 cursor-pointer accent-indigo-600"
                        aria-label="Select all on this page"
                      />
                    </th>
                    <th className="px-4 py-3 whitespace-nowrap"><SortHeader label="Teacher" k="name" sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} /></th>
                    <th className="px-4 py-3 whitespace-nowrap"><SortHeader label="Login ID" k="loginId" sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} /></th>
                    <th className="px-4 py-3 whitespace-nowrap"><SortHeader label="Employee ID" k="employee" sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} /></th>
                    <th className="px-4 py-3 whitespace-nowrap"><SortHeader label="Specialization" k="specialization" sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} /></th>
                    <th className="px-4 py-3 uppercase tracking-wider font-semibold whitespace-nowrap">Classes taught</th>
                    <th className="px-4 py-3 uppercase tracking-wider font-semibold whitespace-nowrap">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((t) => {
                    const p = tp(t);
                    return (
                      <tr key={t.id} className="border-t border-slate-100 hover:bg-slate-50/60 transition-colors">
                        <td className="px-4 py-2.5">
                          <input
                            type="checkbox"
                            checked={selectedIds.has(t.id)}
                            onChange={() => toggleSelected(t.id)}
                            disabled={!!t.exited_at}
                            className="h-3.5 w-3.5 cursor-pointer accent-indigo-600 disabled:opacity-30"
                            aria-label={`Select ${t.full_name}`}
                          />
                        </td>
                        <td className="px-4 py-2.5 text-[13px] font-semibold text-slate-800">{t.full_name}</td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          {t.login_id
                            ? <span className="font-mono text-[12px] text-slate-600 select-all">{t.login_id}</span>
                            : <span className="text-slate-300">—</span>}
                        </td>
                        <td className="px-4 py-2.5 text-[13px] text-slate-600 font-mono tabular-nums">{p?.employee_id ?? '—'}</td>
                        <td className="px-4 py-2.5 text-[13px] text-slate-600">{p?.specialization ?? '—'}</td>
                        <td className="px-4 py-2.5">
                          {(p?.classes_taught ?? []).length === 0 ? (
                            <span className="text-[13px] text-slate-500">—</span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {(p?.classes_taught ?? []).map((c) => (
                                <span key={c} className="inline-flex text-[11px] font-medium text-slate-600 bg-slate-100 rounded-md px-1.5 py-0.5">
                                  {c}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          {/* Account state first — a DEACTIVATED teacher used to
                              show "Active" here purely because they had logged
                              in at some point in the past. Login history is a
                              separate, secondary fact. */}
                          {t.exited_at ? (
                            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-500" title={t.exit_reason ?? undefined}>
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                              Left the school
                            </span>
                          ) : !t.is_active ? (
                            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-rose-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                              Deactivated
                            </span>
                          ) : (
                            <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${t.has_logged_in_ever ? 'text-emerald-700' : 'text-amber-600'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${t.has_logged_in_ever ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                              {t.has_logged_in_ever ? 'Active' : 'Never logged in'}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => openEdit(t)}
                              title="Edit" aria-label={`Edit ${t.full_name}`}
                              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                            >
                              <Pencil size={14} /> <span className="hidden 2xl:inline">Edit</span>
                            </button>
                            <button
                              onClick={() => void handleResetPassword(t)}
                              title="Reset password" aria-label={`Reset password for ${t.full_name}`}
                              disabled={resettingId === t.id}
                              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                            >
                              {resettingId === t.id ? <Loader2 size={12} className="animate-spin" /> : <KeyRound size={14} />}
                              <span className="hidden 2xl:inline">Reset password</span>
                            </button>
                            {/* A former teacher only gets "Bring back" — the
                                deactivate/remove pair makes no sense once they
                                have already gone. */}
                            {t.exited_at ? (
                              <button
                                onClick={() => void handleReinstate(t)}
                                disabled={togglingId === t.id}
                                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600 hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                              >
                                {togglingId === t.id ? <Loader2 size={12} className="animate-spin" /> : <Undo2 size={12} />}
                                Bring back
                              </button>
                            ) : (
                              <>
                                <button
                                  onClick={() => void handleToggleActive(t)}
                                  title={t.is_active ? 'Deactivate' : 'Reactivate'} aria-label={`${t.is_active ? 'Deactivate' : 'Reactivate'} ${t.full_name}`}
                                  disabled={togglingId === t.id}
                                  className={`inline-flex items-center gap-1.5 text-[12px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50 ${
                                    t.is_active ? 'text-slate-500 hover:text-rose-700 hover:bg-rose-50' : 'text-emerald-600 hover:bg-emerald-50'
                                  }`}
                                >
                                  {togglingId === t.id ? <Loader2 size={12} className="animate-spin" /> : t.is_active ? <UserRoundX size={14} /> : <UserCheck size={14} />}
                                  <span className="hidden 2xl:inline">{t.is_active ? 'Deactivate' : 'Reactivate'}</span>
                                </button>
                                <button
                                  onClick={() => void handleExit(t)}
                                  title="Remove from the school" aria-label={`Remove ${t.full_name}`}
                                  disabled={togglingId === t.id}
                                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                                >
                                  <LogOut size={14} /> <span className="hidden 2xl:inline">Remove</span>
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
              <span className="text-[12px] text-slate-500">
                Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
                {filtered.length !== teachers.length && ` (filtered from ${teachers.length})`}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage <= 1}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-600 border border-slate-200 bg-white px-3 py-1.5 rounded-lg disabled:opacity-40 cursor-pointer hover:bg-slate-50"
                >
                  <ChevronLeft size={13} /> Prev
                </button>
                <span className="text-[12px] text-slate-500 tabular-nums">Page {safePage} / {totalPages}</span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage >= totalPages}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-600 border border-slate-200 bg-white px-3 py-1.5 rounded-lg disabled:opacity-40 cursor-pointer hover:bg-slate-50"
                >
                  Next <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Edit teacher modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] px-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-800">Edit teacher</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">
                  Changes are recorded in the audit log. Login credentials are not changed here.
                </p>
              </div>
              <button onClick={() => setEditing(null)} className="text-slate-500 hover:text-slate-600 p-1.5 cursor-pointer"><X size={17} /></button>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); void handleSaveEdit(); }}
              className="p-6 flex flex-col gap-4"
            >
              {error && (
                <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] text-rose-700">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}
              <div>
                <label className={labelCls}>Full name</label>
                <input className={inputCls} value={editName} onChange={(e) => setEditName(e.target.value)} required minLength={2} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Employee ID</label>
                  <input className={inputCls} value={editEmployeeId} onChange={(e) => setEditEmployeeId(e.target.value)} placeholder="Optional" />
                </div>
                <div>
                  <label className={labelCls}>Specialization</label>
                  <input className={inputCls} value={editSpecialization} onChange={(e) => setEditSpecialization(e.target.value)} placeholder="Optional" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Classes taught</label>
                <ClassPicker value={editClasses} onChange={setEditClasses} options={classOptions} />
                <p className="text-[11px] text-slate-500 mt-1">
                  Section and subject mapping lives on Classes &amp; Sections.
                </p>
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button type="button" onClick={() => setEditing(null)} className="text-[13px] font-semibold text-slate-500 hover:text-slate-700 px-4 py-2 rounded-lg cursor-pointer">Cancel</button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
                >
                  {isSavingEdit && <Loader2 size={13} className="animate-spin" />} Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import modal */}
      {showImport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] px-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-800">Bulk import teachers</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">.csv or .xlsx with columns for Name, Employee ID, Specialization and Classes Taught (such as 6|7|8)</p>
              </div>
              <button onClick={() => setShowImport(false)} className="text-slate-500 hover:text-slate-600 p-1.5 cursor-pointer"><X size={17} /></button>
            </div>
            <div className="p-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={downloadImportTemplate}
                className="inline-flex w-fit items-center gap-1.5 self-start text-[12px] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <Download size={13} /> Download a blank template with the columns filled in
              </button>
              <label className={`border-2 border-dashed rounded-lg px-4 py-10 flex flex-col items-center gap-2 cursor-pointer transition-colors ${isImporting ? 'border-slate-200 bg-slate-50' : 'border-slate-300 hover:border-slate-500 hover:bg-slate-50'}`}>
                {isImporting ? <Loader2 size={24} className="animate-spin text-slate-500" /> : <UploadCloud size={24} className="text-slate-500" />}
                <span className="text-[13px] font-medium text-slate-600">{isImporting ? 'Importing…' : 'Click to choose the file'}</span>
                <input type="file" accept=".csv,.xlsx" className="hidden" onChange={handleFileUpload} disabled={isImporting} />
              </label>
              {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-[13px] font-medium text-rose-700">{error}</p>}
              <p className="text-[11px] text-slate-500">After the import, map each teacher to their sections and subjects on the Classes &amp; Sections page.</p>
            </div>
          </div>
        </div>
      )}

      {/* Add single modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] px-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-[15px] font-semibold text-slate-800">Add one teacher</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-slate-600 p-1.5 cursor-pointer"><X size={17} /></button>
            </div>
            <form onSubmit={handleAddSingle} className="p-6 flex flex-col gap-4">
              {error && (
                <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] text-rose-700">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" /> {error}
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Full name <span className="text-rose-500">*</span></label>
                  <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Mrs. Gupta" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Employee ID</label>
                  <input value={newEmployeeId} onChange={(e) => setNewEmployeeId(e.target.value)} placeholder="EMP-104" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Specialization</label>
                  <input value={newSpecialization} onChange={(e) => setNewSpecialization(e.target.value)} placeholder="Mathematics" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Classes taught</label>
                  <ClassPicker value={newClasses} onChange={setNewClasses} options={classOptions} />
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="text-[13px] font-semibold text-slate-500 hover:text-slate-700 px-4 py-2 rounded-lg cursor-pointer">Cancel</button>
                <button type="submit" disabled={isAdding} className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-semibold px-5 py-2 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
                  {isAdding && <Loader2 size={14} className="animate-spin" />} Create account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
