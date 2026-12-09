"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { normalizeEventContent } from "@/utils/eventContent";
import { openCaseStudies } from "@/utils/modules/caseStudies";
import { requireAdmin } from "./auth";

export async function saveCaseStudy(id: string | null, form: FormData) {
  await requireAdmin();
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const labels = form.getAll("detailLabel");
  const values = form.getAll("detailValue");
  const details = labels.map((label, index) => ({
    label: String(label).trim(),
    value: String(values[index] ?? "").trim(),
  }));
  const readContent = (value: FormDataEntryValue | null) => {
    if (typeof value !== "string") return null;
    try {
      return normalizeEventContent(JSON.parse(value));
    } catch {
      return null;
    }
  };
  const category = read("category");
  const title = read("title");
  const summary = readContent(form.get("summary"));
  const problem = readContent(form.get("problem"));
  const approach = readContent(form.get("approach"));
  const goodPractice = readContent(form.get("goodPractice"));
  const learnings = form.getAll("learning").map(readContent);
  if (!category || !title || !summary || !problem || !approach || !goodPractice ||
    !learnings.length || !learnings.every((learning) => learning !== null) ||
    !details.length || labels.length !== values.length ||
    details.some(({ label, value }) => !label || !value)) {
    return "Complete every field and enter content for each learning.";
  }
  const fields = { category, title, summary, problem, approach, goodPractice, learnings, details };
  try {
    const model = await openCaseStudies();
    if (id) {
      const result = await model.updateOne({ _id: id, deleted: false }, { $set: fields });
      if (!result.matchedCount) return "This case study has been deleted.";
    } else {
      await model.create({ _id: randomUUID(), ...fields, position: Date.now() });
    }
  } catch (error) {
    console.error("Save case study", error);
    return "Unable to save the case study. Please try again.";
  }
  revalidatePath("/case-study");
  revalidatePath("/dashboard/case-studies");
  redirect("/dashboard/case-studies");
}

export async function deleteCaseStudy(id: string) {
  await requireAdmin();
  try {
    const model = await openCaseStudies();
    await model.updateOne({ _id: id, deleted: false }, { $set: { deleted: true } });
  } catch (error) {
    console.error("Delete case study", error);
    return "Unable to delete the case study. Please try again.";
  }
  revalidatePath("/case-study");
  revalidatePath("/dashboard/case-studies");
  return "";
}
