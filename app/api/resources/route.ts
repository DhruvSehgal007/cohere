import { openResources } from "@/utils/modules/advisories";
import { createDocumentMutation } from "@/utils/modules/documentMutation";

const mutate = createDocumentMutation(openResources, "resource");

export const POST = mutate;
export const PUT = mutate;
export const DELETE = mutate;
