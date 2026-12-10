export const advisoryPdfLimit = 6 * 1024 * 1024;
export const advisoryImageLimit = 2 * 1024 * 1024;
export const advisoryUploadLimit = 12 * 1024 * 1024;

export type AdvisoryFile = {
  id: string;
  name: string;
  type: string;
  size: number;
};

export type AdvisoryDocument = AdvisoryFile & { label: string };
export type AdvisorySummary = { id: string; title: string; description: string; source: string; imageId?: string };
export type AdvisoryEntry = Omit<AdvisorySummary, "imageId"> & {
  documents: AdvisoryDocument[];
  image?: AdvisoryFile;
};

export function advisoryFileUrl(id: string, file: string) {
  return `/api/advisories/${id}/${file}`;
}

export function resourceFileUrl(id: string, file: string) {
  return `/api/resources/${id}/${file}`;
}
