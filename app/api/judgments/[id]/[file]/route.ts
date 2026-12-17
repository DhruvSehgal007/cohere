import { getJudgmentFile } from "@/utils/modules/advisories";
import { createDocumentResponse } from "@/utils/modules/documentResponse";

export const GET = createDocumentResponse(getJudgmentFile, "judgment-documents");
export const HEAD = GET;
export const POST = GET;
