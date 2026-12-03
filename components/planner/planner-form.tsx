"use client";

import {
  BookOpen,
  Building2,
  CalendarDays,
  Clock,
  FileText,
  Info,
  Layers,
  Medal,
  Settings2,
  Sparkles,
  Upload,
  WandSparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { cn } from "@/lib/utils";

const inputClass =
  "h-10 w-full rounded-md border border-[#dee2e6] bg-white px-4 text-[14px] text-brand-ink outline-none transition placeholder:text-[#adb5bd] focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10";

const selectClass =
  "h-[42px] w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[14px] text-[#6d6d6d] outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10";

const departments = [
  "Select department",
  "Applied Sciences",
  "Building and Construction",
  "Business and Management",
  "Education and Training",
  "Engineering",
  "Health Sciences",
  "Hospitality and Tourism",
  "Information Communication Technology",
  "Agriculture",
  "General",
];

const levels = [
  "Select level",
  "TVET Level 3",
  "TVET Level 4",
  "TVET Level 5",
  "TVET Level 6",
];

function Label({
  htmlFor,
  icon: Icon,
  children,
  required = false,
}: {
  htmlFor: string;
  icon: typeof BookOpen;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-brand-ink mb-1 flex items-center text-[14px] leading-[21px] font-bold"
    >
      <Icon className="text-brand-purple mr-2 h-4 w-4" />
      {children}
      {required ? <span className="ml-1 text-[#dc3545]">*</span> : null}
    </label>
  );
}

export function PlannerForm() {
  const [mode, setMode] = useState<"generate" | "import">("generate");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="rounded-[16px] border border-[rgba(57,44,125,0.08)] bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
      <h5 className="text-brand-ink text-[20.8px] leading-[27px] font-bold">
        Create New Learning Plan
      </h5>
      <p className="mt-1 mb-6 text-[15px] leading-[22.5px] text-[#6b7280]">
        Fill in your course details and upload your curriculum to generate a plan.
      </p>

      <div className="mb-6 flex items-start gap-2.5 rounded-[10px] border border-[#f59e0b] bg-[linear-gradient(135deg,#FEF3C7,#FDE68A)] px-[18px] py-3.5">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#d97706]" />
        <span className="text-[14px] leading-[21px] font-medium text-[#92400e]">
          Free preview is limited to <strong>6 weeks</strong>. Sign up for full plans with
          unlimited weeks.
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-2">
          <Label htmlFor="creation-mode" icon={Settings2} required>
            Plan Creation Method
          </Label>
          <div
            id="creation-mode"
            className="flex rounded-lg border border-black/5 bg-[#f8f8f8] p-1"
          >
            <button
              type="button"
              onClick={() => setMode("generate")}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 text-[14px] font-semibold transition-colors",
                mode === "generate"
                  ? "bg-[#342777] text-white"
                  : "hover:text-brand-ink text-[#6b7280]",
              )}
            >
              <Sparkles className="h-3.5 w-3.5" /> Generate
            </button>
            <button
              type="button"
              onClick={() => setMode("import")}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 text-[14px] font-semibold transition-colors",
                mode === "import"
                  ? "bg-[#342777] text-white"
                  : "hover:text-brand-ink text-[#6b7280]",
              )}
            >
              <Upload className="h-3.5 w-3.5" /> Import
            </button>
          </div>
        </div>

        <div className="grid gap-x-6 gap-y-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <Label htmlFor="course_title" icon={BookOpen} required>
              Course / Unit Title
            </Label>
            <input
              id="course_title"
              required
              placeholder="e.g. Web Development, Data Structures..."
              className={inputClass}
            />
          </div>

          <div className="md:col-span-3">
            <Label htmlFor="department" icon={Building2} required>
              Department
            </Label>
            <select id="department" required className={selectClass}>
              {departments.map((department) => (
                <option key={department}>{department}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <Label htmlFor="level" icon={Medal} required>
              Level
            </Label>
            <select id="level" required className={selectClass}>
              {levels.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </div>

          {mode === "generate" ? (
            <>
              <div className="md:col-span-3">
                <Label htmlFor="weeks" icon={CalendarDays} required>
                  Total Weeks
                </Label>
                <input
                  id="weeks"
                  type="number"
                  min={4}
                  max={15}
                  defaultValue={6}
                  required
                  className={inputClass}
                />
                <p className="mt-1 text-[12.5px] text-[#6b7280]">
                  Free preview limited to 6 weeks.
                </p>
              </div>

              <div className="md:col-span-3">
                <Label htmlFor="sessions_per_week" icon={Clock} required>
                  Sessions/Week
                </Label>
                <input
                  id="sessions_per_week"
                  type="number"
                  min={1}
                  max={6}
                  defaultValue={2}
                  required
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-3">
                <Label htmlFor="course_type" icon={Layers} required>
                  Course Type
                </Label>
                <select id="course_type" required className={selectClass}>
                  <option value="modularized">Modularized</option>
                  <option value="regular">Cycle 1 &amp; 2</option>
                </select>
                <p className="mt-1 text-[12.5px] text-[#6b7280]">
                  Cycle 1 &amp; 2 = CAT takes full week
                </p>
              </div>

              <div className="md:col-span-3">
                <Label htmlFor="cat_weeks" icon={Settings2}>
                  CAT Weeks
                </Label>
                <input
                  id="cat_weeks"
                  type="number"
                  min={0}
                  max={3}
                  defaultValue={1}
                  className={inputClass}
                />
                <p className="mt-1 text-[12.5px] text-[#6b7280]">
                  Set to 0 for no CAT weeks (Max 3).
                </p>
              </div>

              <div className="md:col-span-12">
                <Label htmlFor="layout_style" icon={Settings2} required>
                  Format / Layout Style
                </Label>
                <select id="layout_style" required className={selectClass}>
                  <option value="modern">KSTVET (Updated Standard)</option>
                  <option value="classic">Ministry Standard</option>
                </select>
                <p className="mt-1 text-[12.5px] text-[#6b7280]">
                  Choose Ministry Standard for &apos;Trainer Activities&apos; or KSTVET
                  (Updated Standard) for &apos;Key Learning Points&apos;.
                </p>
              </div>
            </>
          ) : null}

          <div className="md:col-span-12">
            <Label htmlFor="syllabus_document" icon={Upload} required>
              {mode === "generate"
                ? "Upload Curriculum (CU)"
                : "Upload Learning Plan Table"}
            </Label>
            <input
              id="syllabus_document"
              type="file"
              required
              accept={mode === "generate" ? ".pdf,.docx" : ".csv,.xlsx,.docx"}
              className="block h-10 w-full cursor-pointer rounded-md border border-[#dee2e6] bg-white text-[14px] text-[#6d6d6d] file:mr-3 file:h-full file:border-0 file:bg-[#f8f9fa] file:px-3 file:text-[13px] file:font-medium file:text-[#495057]"
            />
            <p className="mt-1 text-[12.5px] text-[#6b7280]">
              {mode === "generate"
                ? "Upload the unit curriculum (PDF or DOCX) to extract topics & generate sessions."
                : "Upload your pre-existing learning plan file (.csv, .xlsx, .docx)."}
            </p>
          </div>

          <div className="md:col-span-12">
            <Label htmlFor="os_document" icon={FileText}>
              Occupational Standard (OS)
            </Label>
            <input
              id="os_document"
              type="file"
              accept=".pdf,.docx"
              className="block h-10 w-full cursor-pointer rounded-md border border-[#dee2e6] bg-white text-[14px] text-[#6d6d6d] file:mr-3 file:h-full file:border-0 file:bg-[#f8f9fa] file:px-3 file:text-[13px] file:font-medium file:text-[#495057]"
            />
            <p className="mt-1 text-[12.5px] text-[#6b7280]">
              Upload the unit OS (PDF or DOCX) to auto-populate Unit Code &amp;
              Performance Criteria.
            </p>
          </div>
        </div>

        {submitted ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-lg border border-[#f5c2c7] bg-[#f8d7da] px-4 py-3 text-[14px] text-[#842029]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Plan generation is not connected yet. The generation API is pending
              approval; your form has not been submitted anywhere.
            </p>
          </div>
        ) : null}

        <div className="mt-[60px] flex justify-end">
          <button
            type="submit"
            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[24px] bg-[#e70d0d] px-4 text-[15px] font-medium text-white transition hover:bg-[#c80b0b]"
          >
            <WandSparkles className="h-4 w-4" />
            {mode === "generate" ? "Generate Plan" : "Import Learning Plan"}
          </button>
        </div>
      </form>
    </div>
  );
}
