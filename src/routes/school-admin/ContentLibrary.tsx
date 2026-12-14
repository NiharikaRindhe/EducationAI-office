import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, X, BookOpen, Database, Clock3, CircleAlert, Info } from 'lucide-react';
import { api } from '../../lib/api';
import { MetricCard, PortalPageHeader } from '../../components/shared/PortalPageHeader';
import { BookUploader } from '../../components/shared/BookUploader';
import { BookLibraryTable } from '../../components/shared/BookLibraryTable';
import { useBookLibrary } from '../../lib/bookLibrary';

/**
 * A school's own supplementary book shelf. Uploads here are school-scoped —
 * only this school's students retrieve from them — and capped per class and
 * subject, with a support ticket as the only route past the cap so the
 * platform team stays in the loop on storage growth.
 */

interface SubjectRow {
  class_num: number;
  subject: string;
}

// Must match SCHOOL_UPLOAD_LIMIT_PER_SUBJECT in api/src/services/superAdminContent.service.ts
const UPLOAD_LIMIT_PER_SUBJECT = 3;

export const SchoolAdminContentLibrary: React.FC = () => {
  const navigate = useNavigate();
  const lib = useBookLibrary({ basePath: '/school-admin' });
  const [subjects, setSubjects] = useState<SubjectRow[]>([]);
  const [activeView, setActiveView] = useState<'library' | 'upload'>('library');

  useEffect(() => {
    void api.get<SubjectRow[]>('/school-admin/subjects').then(setSubjects).catch(() => { /* the form explains an empty list */ });
  }, []);

  const subjectsForClass = useMemo(
    () => (classNum: number) => subjects.filter((s) => s.class_num === classNum).map((s) => s.subject),
    [subjects],
  );

  // A failed job holds no storage and never reached the tutor, so it doesn't
  // burn a slot — matching how the server counts them.
  const quotaFor = useMemo(
    () => (classNum: number, subject: string) => ({
      used: lib.all.filter((j) => j.class_num === classNum && j.subject === subject && j.status !== 'error').length,
      limit: UPLOAD_LIMIT_PER_SUBJECT,
    }),
    [lib.all],
  );

  const goRaiseTicket = (classNum: number, subject: string) => {
    navigate('/school-admin/tickets', {
      state: {
        prefillTicket: {
          category: 'content',
          subject: `More book uploads needed — Class ${classNum} ${subject}`,
          body: `We've reached the limit of ${UPLOAD_LIMIT_PER_SUBJECT} uploaded books for Class ${classNum} ${subject} and need to add more. Could you help us add: `,
        },
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <PortalPageHeader
        eyebrow="Content library"
        title="Your school's books"
        description="Upload supplementary PDFs for your own students. Each book is read, indexed and then answerable by the AI tutor — alongside the platform's own curriculum library."
      >
        <div className="portal-metrics-grid">
          <MetricCard label="Books" value={lib.counts.total} hint="uploaded by your school" icon={<BookOpen size={18} />} />
          <MetricCard label="Ready" value={lib.counts.ready} hint="answerable by the tutor" icon={<Database size={18} />} tone="emerald" />
          <MetricCard label="Processing" value={lib.counts.processing} hint="being indexed" icon={<Clock3 size={18} />} tone="sky" />
          <MetricCard
            label="Needs attention"
            value={lib.counts.failed}
            hint={lib.counts.failed ? 'failed — re-process them' : 'all healthy'}
            icon={<CircleAlert size={18} />}
            tone={lib.counts.failed ? 'rose' : 'slate'}
          />
        </div>
      </PortalPageHeader>

      {lib.error && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
          <AlertCircle size={15} className="shrink-0" /> {lib.error}
          <button onClick={() => lib.setError('')} className="ml-auto cursor-pointer"><X size={14} /></button>
        </div>
      )}

      <div className="inline-flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1 shadow-sm" role="tablist" aria-label="Content library sections">
        {([
          { id: 'library', label: `Uploaded content (${lib.counts.total})` },
          { id: 'upload', label: 'Upload new content' },
        ] as const).map((view) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeView === view.id}
            key={view.id}
            onClick={() => setActiveView(view.id)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
              activeView === view.id ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>

      {activeView === 'upload' ? (
        <BookUploader
        uploadPath="/school-admin/ncert/upload"
        subjectsForClass={subjectsForClass}
        onUploaded={() => void lib.reload()}
        title="Upload a book"
        subtitle={`PDF up to 150 MB · visible only to your school · ${UPLOAD_LIMIT_PER_SUBJECT} books per class & subject.`}
        titlePlaceholder="Extra Practice Worksheets (Class 7)"
        quotaFor={quotaFor}
        onQuotaExceeded={goRaiseTicket}
        quotaActionLabel="Raise a ticket to add more"
        footerNote={
          <span className="flex items-start gap-2">
            <Info size={14} className="mt-px shrink-0 text-slate-400" />
            <span>
              Indexing runs in the background — you can leave this page. A book becomes
              <span className="font-semibold text-emerald-700"> Ready</span> once the tutor can cite it,
              usually within a few minutes of upload.
            </span>
          </span>
        }
      />

      ) : (
        <BookLibraryTable
          lib={lib}
          heading="Your school's uploaded content"
          description="Search, filter and review your school's uploads. Only your students retrieve from these books."
        />
      )}
    </div>
  );
};
