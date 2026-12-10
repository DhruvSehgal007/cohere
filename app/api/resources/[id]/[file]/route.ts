import { getResourceFile } from "@/utils/modules/advisories";
import { createDocumentResponse } from "@/utils/modules/documentResponse";

export const GET = createDocumentResponse(getResourceFile, "resource-documents", true);
export const HEAD = GET;
