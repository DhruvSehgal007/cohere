import { getAdvisoryFile } from "@/utils/modules/advisories";
import { createDocumentResponse } from "@/utils/modules/documentResponse";

export const GET = createDocumentResponse(getAdvisoryFile, "advisory-documents");
export const HEAD = GET;
export const POST = GET;
