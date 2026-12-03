"use client";

import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Clock,
  FileText,
  Info,
  Layers,
  Loader2,
  Medal,
  RotateCcw,
  Settings2,
  Sparkles,
  Upload,
  WandSparkles,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { GenerationLoader } from "@/components/planner/generation-loader";
import { PlanDocument } from "@/components/planner/plan-document";
import { cn } from "@/lib/utils";

const inputClass =
  "h-10 w-full rounded-md border border-[#dee2e6] bg-white px-4 text-[14px] text-brand-ink outline-none transition placeholder:text-[#adb5bd] focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10";

const selectClass =
  "h-[42px] w-full rounded-md border border-[#dee2e6] bg-white px-3 text-[14px] text-[#6d6d6d] outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10";

const fileClass =
  "block h-10 w-full cursor-pointer rounded-md border border-[#dee2e6] bg-white text-[14px] text-[#6d6d6d] file:mr-3 file:h-full file:border-0 file:bg-[#f8f9fa] file:px-3 file:text-[13px] file:font-medium file:text-[#495057]";

const departments = [
  "Select department",
  "Agriculture",
  "Social Work",
  "Health Science",
  "Liberal Studies",
  "Applied Sciences",
  "Business Studies",
  "Building and Civil",
  "Hospitality and Tourism",
  "Electrical and Electronic",
  "Computing and Informatics",
  "Mechanical and Automotive",
  "Fashion Design and Cosmetology",
];

const levels = ["Select level", "Level 3", "Level 4", "Level 5", "Level 6"];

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

export function PlannerForm(props: {
  chrome?: boolean;
  showPreviewNotice?: boolean;
  defaultWeeks?: number;
}) {
  const chrome = props.chrome ?? true;
  const showPreviewNotice = props.showPreviewNotice ?? true;
  const defaultWeeks = props.defaultWeeks ?? 6;
  const [mode, setMode] = useState<"generate" | "import">("generate");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [planHtml, setPlanHtml] = useState<string | null>(null);
  const [planId, setPlanId] = useState<number | null>(null);
  const [planWeeks, setPlanWeeks] = useState(6);

  useEffect(() => {
    if (!busy) return;
    const timer = window.setInterval(() => {
      setProgress((current) =>
        Math.min(92, current + Math.max(1, (92 - current) * 0.08)),
      );
    }, 1200);
    return () => window.clearInterval(timer);
  }, [busy]);

  useEffect(() => {
    if (!busy) return;
    const timer = window.setTimeout(() => {
      document.getElementById("planner-loading")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);
    return () => window.clearTimeout(timer);
  }, [busy]);

  async function pollStatus(taskId: string): Promise<void> {
    for (let attempt = 0; attempt < 180; attempt += 1) {
      await new Promise((resolve) => window.setTimeout(resolve, 3000));
      const response = await fetch(
        `/api/public/planner/status/${encodeURIComponent(taskId)}`,
        { cache: "no-store" },
      );
      const payload = (await response.json()) as {
        status?: string;
        html?: string;
        plan_id?: number;
        error?: string;
      };

      if (payload.status === "pending") {
        setStatus("Building your learning plan…");
        continue;
      }

      if (payload.status === "success" && payload.html) {
        setProgress(100);
        setPlanHtml(payload.html);
        setPlanId(payload.plan_id ?? null);
        setStatus(null);
        window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
        return;
      }

      throw new Error(payload.error ?? "Plan generation failed.");
    }

    throw new Error("Generation timed out. Please try again.");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setProgress(6);
    setPlanHtml(null);
    setPlanId(null);
    setStatus("Uploading your curriculum…");

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);
      formData.set("creation_mode", mode);
      setPlanWeeks(Number(formData.get("weeks") ?? 6));

      const response = await fetch("/api/public/planner/generate", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json()) as {
        status?: string;
        task_id?: string;
        html?: string;
        plan_id?: number;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "Could not start plan generation.");
      }

      if (payload.status === "success" && payload.html) {
        setProgress(100);
        setPlanHtml(payload.html);
        setPlanId(payload.plan_id ?? null);
        setStatus(null);
        window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
        return;
      }

      if (!payload.task_id) {
        throw new Error("The planner did not return a task id.");
      }

      setStatus("Building your learning plan…");
      await pollStatus(payload.task_id);
    } catch (caught) {
      setProgress(0);
      setError(caught instanceof Error ? caught.message : "Plan generation failed.");
      setStatus(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {!planHtml ? (
        <div
          className={
            chrome
              ? "rounded-[16px] border border-[rgba(57,44,125,0.08)] bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
              : ""
          }
        >
          {chrome ? (
            <>
              <h5 className="text-brand-ink text-[20.8px] leading-[27px] font-bold">
                Create New Learning Plan
              </h5>
              <p className="mt-1 mb-6 text-[15px] leading-[22.5px] text-[#6b7280]">
                Fill in your course details and upload your curriculum to generate a plan.
              </p>
            </>
          ) : null}

          {showPreviewNotice ? (
            <div className="mb-6 flex items-start gap-2.5 rounded-[10px] border border-[#f59e0b] bg-[linear-gradient(135deg,#FEF3C7,#FDE68A)] px-[18px] py-3.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#d97706]" />
              <span className="text-[14px] leading-[21px] font-medium text-[#92400e]">
                Free preview is limited to <strong>6 weeks</strong>. Sign up for full
                plans with unlimited weeks.
              </span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit}>
            <input type="hidden" name="creation_mode" value={mode} />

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
                  disabled={busy}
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
                  disabled={busy}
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
                  name="course_title"
                  required
                  placeholder="e.g. Web Development, Data Structures..."
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-3">
                <Label htmlFor="department" icon={Building2} required>
                  Department
                </Label>
                <select
                  id="department"
                  name="department"
                  required
                  className={selectClass}
                >
                  {departments.map((department) => (
                    <option key={department}>{department}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <Label htmlFor="level" icon={Medal} required>
                  Level
                </Label>
                <select id="level" name="level" required className={selectClass}>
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
                      name="weeks"
                      type="number"
                      min={4}
                      max={15}
                      defaultValue={defaultWeeks}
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
                      name="sessions_per_week"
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
                    <select
                      id="course_type"
                      name="course_type"
                      required
                      className={selectClass}
                    >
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
                      name="cat_weeks"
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
                    <select
                      id="layout_style"
                      name="layout_style"
                      required
                      className={selectClass}
                    >
                      <option value="modern">KSTVET (Updated Standard)</option>
                      <option value="classic">Ministry Standard</option>
                    </select>
                    <p className="mt-1 text-[12.5px] text-[#6b7280]">
                      Choose Ministry Standard for &apos;Trainer Activities&apos; or
                      KSTVET (Updated Standard) for &apos;Key Learning Points&apos;.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <input type="hidden" name="weeks" value="6" />
                  <input type="hidden" name="sessions_per_week" value="2" />
                  <input type="hidden" name="course_type" value="modularized" />
                  <input type="hidden" name="cat_weeks" value="0" />
                  <input type="hidden" name="layout_style" value="modern" />
                </>
              )}

              <div className="md:col-span-12">
                <Label htmlFor="syllabus_document" icon={Upload} required>
                  {mode === "generate"
                    ? "Upload Curriculum (CU)"
                    : "Upload Learning Plan Table"}
                </Label>
                <input
                  id="syllabus_document"
                  name="syllabus_document"
                  type="file"
                  required
                  accept={mode === "generate" ? ".pdf,.docx" : ".csv,.xlsx,.docx"}
                  className={fileClass}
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
                  name="os_document"
                  type="file"
                  accept=".pdf,.docx"
                  className={fileClass}
                />
                <p className="mt-1 text-[12.5px] text-[#6b7280]">
                  Upload the unit OS (PDF or DOCX) to auto-populate Unit Code &amp;
                  Performance Criteria.
                </p>
              </div>
            </div>

            {error ? (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-lg border border-[#f5c2c7] bg-[#f8d7da] px-4 py-3 text-[14px] text-[#842029]"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{error}</p>
              </div>
            ) : null}

            <div className="mt-[60px] flex justify-end">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[24px] bg-[#e70d0d] px-4 text-[15px] font-medium text-white transition hover:bg-[#c80b0b] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <WandSparkles className="h-4 w-4" />
                )}
                {busy
                  ? "Generating…"
                  : mode === "generate"
                    ? "Generate Plan"
                    : "Import Learning Plan"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {busy ? (
        <div id="planner-loading">
          <GenerationLoader
            progress={progress}
            title={
              mode === "generate"
                ? "Generating Learning Plan..."
                : "Importing Learning Plan..."
            }
            status={status ?? "Initializing generation..."}
          />
        </div>
      ) : null}

      {planHtml ? (
        <>
          <div className="rounded-[12px] bg-[linear-gradient(135deg,#392C7D,#5B4DB5)] p-6 text-center text-white">
            <h5 className="text-[20px] font-bold text-white">Want the Full Plan?</h5>
            <p className="mx-auto mt-2 max-w-[720px] text-[14px] text-white/80">
              Sign up for free to unlock full downloads, session plans, content
              generation, and saved history.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setPlanHtml(null);
                  setPlanId(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex h-[42px] items-center gap-2 rounded-md bg-white px-5 text-[14px] font-semibold text-[#191919]"
              >
                <RotateCcw className="h-4 w-4" /> Generate New Plan
              </button>
              <a
                href="https://tvetschoolms.co.ke/planner/signup/"
                className="inline-flex h-[42px] items-center gap-2 rounded-md bg-white px-5 text-[14px] font-semibold text-[#191919]"
              >
                Create Free Account <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h6 className="text-brand-ink mb-3 text-[15px] font-semibold">
              Generated Plan ({planWeeks} Weeks)
            </h6>
            {planId ? (
              <a
                href={`https://tvetschoolms.co.ke/try-planner/export/docx/?plan_id=${planId}`}
                target="_blank"
                rel="noreferrer"
                className="mb-3 flex h-8 w-full items-center justify-center gap-2 rounded-md bg-[#ff4667] text-[12px] font-semibold text-white hover:bg-[#e63f5d]"
              >
                <FileText className="h-3.5 w-3.5" /> Preview DOCX
              </a>
            ) : null}
            <PlanDocument html={planHtml} title={`Learning plan ${planId ?? ""}`} />
          </div>
        </>
      ) : null}
    </div>
  );
}
