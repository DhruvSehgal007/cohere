import { openJudgments } from "@/utils/modules/advisories";
import { createDocumentMutation } from "@/utils/modules/documentMutation";

const mutate = createDocumentMutation(openJudgments, "judgment");

export const POST = mutate;
export const PUT = mutate;
export const DELETE = mutate;
