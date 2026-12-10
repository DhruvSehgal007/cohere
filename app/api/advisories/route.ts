import { openAdvisories } from "@/utils/modules/advisories";
import { createDocumentMutation } from "@/utils/modules/documentMutation";

const mutate = createDocumentMutation(openAdvisories, "advisory");

export const POST = mutate;
export const PUT = mutate;
export const DELETE = mutate;
