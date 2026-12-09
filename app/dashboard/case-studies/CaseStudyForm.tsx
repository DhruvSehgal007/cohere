"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import EventContentEditor from "@/app/dashboard/events/EventContentEditor";
import { paragraphsToEventContent } from "@/utils/eventContent";
import { caseSectionKeys, caseSections, type CaseStudyText, type CaseStudyEntry } from "@/utils/caseStudies";
import { saveCaseStudy } from "./actions";

const field = "w-full rounded-lg border border-[#439897]/30 px-3 py-2 font-normal";
const label = "block space-y-1 font-semibold";

function toEditorContent(value?: CaseStudyText) {
  return typeof value === "string" || !value
    ? paragraphsToEventContent(value?.split(/\r?\n/) ?? [])
    : value;
}

export default function CaseStudyForm({ entry }: { entry?: CaseStudyEntry }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const [details, setDetails] = useState(() =>
    (entry?.details ?? ["Client", "Role", "Nature of engagement", "Area of intervention"]
      .map((label) => ({ label, value: "" })))
      .map((detail, id) => ({ ...detail, id })),
  );
  const [nextId, setNextId] = useState(details.length);

  const [sections, setSections] = useState(() => ({
    summary: toEditorContent(entry?.summary),
    problem: toEditorContent(entry?.problem),
    approach: toEditorContent(entry?.approach),
    goodPractice: toEditorContent(entry?.goodPractice),
  }));
  const [learnings, setLearnings] = useState(() =>
    (entry?.learnings ?? [""]).map((value, id) => ({ id, content: toEditorContent(value) })),
  );
  const [nextLearningId, setNextLearningId] = useState(learnings.length);

  return (
    <section className="w-full min-w-0 space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Link href="/dashboard/case-studies" className="text-sm font-semibold text-[#286567]">Back to Case Studies</Link>
      <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">{entry ? "Edit Case Study" : "Add Case Study"}</h1>
      <form onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        for (const key of caseSectionKeys) data.set(key, JSON.stringify(sections[key]));
        for (const { content } of learnings) data.append("learning", JSON.stringify(content));
        setError("");
        startTransition(async () => {
          setError(await saveCaseStudy(entry?.id ?? null, data));
        });
      }}>
        <fieldset disabled={pending} className="min-w-0 space-y-5 rounded-xl border border-[#439897]/25 bg-white p-4 sm:p-6">
          <label className={label}>Category
            <input name="category" defaultValue={entry?.category} required className={field} />
          </label>
          <label className={label}>Case study title
            <input name="title" defaultValue={entry?.title} required className={field} />
          </label>
          <fieldset className="space-y-3">
            <legend className="mb-2 text-lg font-bold">Case Details</legend>
            {details.map((detail, index) => (
              <div key={detail.id} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
                <label className={label}>Heading {index + 1}
                  <input name="detailLabel" defaultValue={detail.label} required className={field} />
                </label>
                <label className={label}>Value {index + 1}
                  <input name="detailValue" defaultValue={detail.value} required className={field} />
                </label>
                <button type="button" disabled={details.length === 1} onClick={() => setDetails(details.filter(({ id }) => id !== detail.id))} className="px-2 py-2 text-red-700 disabled:opacity-40">
                  Remove
                </button>
              </div>
            ))}
            <button type="button" onClick={() => {
              setDetails([...details, { id: nextId, label: "", value: "" }]);
              setNextId(nextId + 1);
            }} className="text-[#367f7e]">Add detail</button>
          </fieldset>
          {caseSectionKeys.map((key) => (
            <EventContentEditor
              key={key}
              label={caseSections[key]}
              value={sections[key]}
              disabled={pending}
              onChange={(content) => setSections((current) => ({ ...current, [key]: content }))}
            />
          ))}
          <fieldset className="min-w-0 space-y-4">
            <legend className="text-lg font-bold">Key Learnings</legend>
            {learnings.map(({ id, content }, index) => (
              <div key={id} className="space-y-2">
                <EventContentEditor
                  label={`Learning ${index + 1}`}
                  value={content}
                  disabled={pending}
                  onChange={(value) => setLearnings((current) =>
                    current.map((item) => item.id === id ? { id, content: value } : item),
                  )}
                />
                <button type="button" disabled={learnings.length === 1} onClick={() => setLearnings((current) =>
                  current.filter((item) => item.id !== id),
                )} className="text-sm font-semibold text-red-700 disabled:opacity-40">
                  Remove learning {index + 1}
                </button>
              </div>
            ))}
            <button type="button" onClick={() => {
              setLearnings((current) => [...current, { id: nextLearningId, content: toEditorContent() }]);
              setNextLearningId(nextLearningId + 1);
            }} className="font-semibold text-[#286567]">Add learning</button>
          </fieldset>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <button disabled={pending} className="rounded-lg bg-[#367f7e] px-4 py-2 font-semibold text-white disabled:opacity-60">
            {pending ? "Saving…" : "Save Case Study"}
          </button>
        </fieldset>
      </form>
    </section>
  );
}
